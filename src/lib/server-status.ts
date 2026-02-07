import type { ServerStatus } from "@/types";

const MC_HOST = process.env.MC_SERVER_HOST || "localhost";
const MC_PORT = parseInt(process.env.MC_SERVER_PORT || "25565");
const RCON_HOST = process.env.RCON_HOST || "localhost";
const RCON_PORT = parseInt(process.env.RCON_PORT || "25575");
const RCON_PASSWORD = process.env.RCON_PASSWORD || "";

/**
 * Query server status using MC protocol (SLP)
 */
export async function getServerStatus(): Promise<ServerStatus> {
  try {
    // Dynamic import to avoid issues if package not installed
    const { status } = await import("minecraft-server-util");

    const response = await status(MC_HOST, MC_PORT, { timeout: 5000 });

    return {
      online: true,
      players: {
        online: response.players.online,
        max: response.players.max,
        list:
          response.players.sample?.map((p) => ({
            name: p.name,
            uuid: p.id,
          })) || [],
      },
      version: response.version.name,
      motd:
        typeof response.motd === "string"
          ? response.motd
          : response.motd.toString(),
      favicon: response.favicon || undefined,
    };
  } catch (err) {
    console.error("Server status query failed:", err);
    return {
      online: false,
      players: { online: 0, max: 0, list: [] },
      version: "Unknown",
      motd: "Server offline",
    };
  }
}

/**
 * Get TPS via RCON (optional)
 */
export async function getServerTps(): Promise<number | null> {
  if (!RCON_PASSWORD) return null;

  try {
    const { Rcon } = await import("rcon-client");
    const rcon = await Rcon.connect({
      host: RCON_HOST,
      port: RCON_PORT,
      password: RCON_PASSWORD,
    });

    // PaperMC supports the /tps command
    const response = await rcon.send("tps");
    await rcon.end();

    // Parse TPS from response like "§6TPS from last 1m, 5m, 15m: §a20.0, §a20.0, §a20.0"
    const match = response.match(/(\d+\.?\d*)/);
    return match ? parseFloat(match[1]) : null;
  } catch (err) {
    console.error("RCON TPS query failed:", err);
    return null;
  }
}
