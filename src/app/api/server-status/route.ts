import { NextResponse } from "next/server";
import { getServerStatus, getServerTps } from "@/lib/server-status";

export const revalidate = 15; // ISR: refresh every 15 seconds

export async function GET() {
  try {
    const [status, tps] = await Promise.all([
      getServerStatus(),
      getServerTps(),
    ]);

    return NextResponse.json({
      ...status,
      tps,
    });
  } catch (error) {
    console.error("Server status API error:", error);
    return NextResponse.json(
      { online: false, players: { online: 0, max: 0, list: [] }, version: "Unknown", motd: "Error" },
      { status: 500 }
    );
  }
}
