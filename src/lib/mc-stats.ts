import fs from "fs/promises";
import path from "path";
import type { MinecraftStats, PlayerProfile } from "@/types";

const MC_PATH = process.env.MC_SERVER_PATH || "/opt/minecraft/server";

// Cache for UUID -> username mappings
let usercacheData: Array<{ uuid: string; name: string }> | null = null;
let usercacheLastRead = 0;
const CACHE_TTL = 60_000; // 1 minute

/**
 * Read the usercache.json from the MC server to get UUID -> name mappings
 */
export async function getUsercache(): Promise<
  Array<{ uuid: string; name: string }>
> {
  const now = Date.now();
  if (usercacheData && now - usercacheLastRead < CACHE_TTL) {
    return usercacheData;
  }

  try {
    const filePath = path.join(MC_PATH, "usercache.json");
    const raw = await fs.readFile(filePath, "utf-8");
    usercacheData = JSON.parse(raw);
    usercacheLastRead = now;
    return usercacheData!;
  } catch {
    console.error("Failed to read usercache.json");
    return [];
  }
}

/**
 * Get player name from UUID via usercache
 */
export async function getPlayerName(uuid: string): Promise<string> {
  const cache = await getUsercache();
  const entry = cache.find(
    (e) => e.uuid.replace(/-/g, "") === uuid.replace(/-/g, "")
  );
  return entry?.name || uuid;
}

/**
 * Read raw stats JSON for a single player
 */
export async function readPlayerStats(
  uuid: string
): Promise<MinecraftStats | null> {
  try {
    // Stats files use UUID with dashes
    const dashedUuid = formatUuid(uuid);
    const filePath = path.join(MC_PATH, "world", "stats", `${dashedUuid}.json`);
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/**
 * Get all player UUIDs that have stats files
 */
export async function getAllPlayerUuids(): Promise<string[]> {
  try {
    const statsDir = path.join(MC_PATH, "world", "stats");
    const files = await fs.readdir(statsDir);
    return files
      .filter((f) => f.endsWith(".json"))
      .map((f) => f.replace(".json", ""));
  } catch {
    console.error("Failed to read stats directory");
    return [];
  }
}

/**
 * Helper to get a custom stat value
 */
function getCustomStat(stats: MinecraftStats, key: string): number {
  return stats.stats?.["minecraft:custom"]?.[`minecraft:${key}`] || 0;
}

/**
 * Sum all values in a stat category
 */
function sumCategory(
  stats: MinecraftStats,
  category: string
): number {
  const cat =
    stats.stats?.[`minecraft:${category}` as keyof MinecraftStats["stats"]];
  if (!cat) return 0;
  return Object.values(cat).reduce((sum, val) => sum + val, 0);
}

/**
 * Build a full player profile from raw stats
 */
export async function getPlayerProfile(
  uuid: string
): Promise<PlayerProfile | null> {
  const stats = await readPlayerStats(uuid);
  if (!stats) return null;

  const name = await getPlayerName(uuid);

  return {
    uuid: formatUuid(uuid),
    name,
    playtime: getCustomStat(stats, "play_time") || getCustomStat(stats, "play_one_minute"),
    deaths: getCustomStat(stats, "deaths"),
    mobKills: getCustomStat(stats, "mob_kills"),
    playerKills: getCustomStat(stats, "player_kills"),
    blocksMined: sumCategory(stats, "mined"),
    blocksPlaced: sumCategory(stats, "used"), // "used" includes block placement
    distanceWalked: getCustomStat(stats, "walk_one_cm"),
    distanceSprinted: getCustomStat(stats, "sprint_one_cm"),
    jumps: getCustomStat(stats, "jump"),
    damageDealt: getCustomStat(stats, "damage_dealt"),
    damageTaken: getCustomStat(stats, "damage_taken"),
    foodEaten: getCustomStat(stats, "eat_cake_slice") + sumCategory(stats, "used"), // approximate
    timeSinceLastDeath: getCustomStat(stats, "time_since_death"),
    fishCaught: getCustomStat(stats, "fish_caught"),
    animalsBred: getCustomStat(stats, "animals_bred"),
    raw: stats,
  };
}

/**
 * Get all player profiles
 */
export async function getAllPlayerProfiles(): Promise<PlayerProfile[]> {
  const uuids = await getAllPlayerUuids();
  const profiles = await Promise.all(uuids.map(getPlayerProfile));
  return profiles.filter((p): p is PlayerProfile => p !== null);
}

/**
 * Format UUID with dashes if needed
 */
function formatUuid(uuid: string): string {
  const clean = uuid.replace(/-/g, "");
  if (clean.length !== 32) return uuid;
  return `${clean.slice(0, 8)}-${clean.slice(8, 12)}-${clean.slice(12, 16)}-${clean.slice(16, 20)}-${clean.slice(20)}`;
}

/**
 * Format ticks to human readable time
 */
export function formatPlaytime(ticks: number): string {
  const totalSeconds = Math.floor(ticks / 20);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);

  if (days > 0) return `${days}d ${hours}h ${minutes}m`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

/**
 * Format distance from cm to readable
 */
export function formatDistance(cm: number): string {
  const km = cm / 100_000;
  if (km >= 1) return `${km.toFixed(1)} km`;
  const m = cm / 100;
  return `${m.toFixed(0)} m`;
}
