// Minecraft statistics categories from world/stats/<uuid>.json
export interface MinecraftStats {
  stats: {
    "minecraft:custom"?: Record<string, number>;
    "minecraft:mined"?: Record<string, number>;
    "minecraft:broken"?: Record<string, number>;
    "minecraft:crafted"?: Record<string, number>;
    "minecraft:used"?: Record<string, number>;
    "minecraft:picked_up"?: Record<string, number>;
    "minecraft:dropped"?: Record<string, number>;
    "minecraft:killed"?: Record<string, number>;
    "minecraft:killed_by"?: Record<string, number>;
  };
  DataVersion: number;
}

export interface PlayerProfile {
  uuid: string;
  name: string;
  // Derived stats
  playtime: number; // ticks
  deaths: number;
  mobKills: number;
  playerKills: number;
  blocksMined: number;
  blocksPlaced: number;
  distanceWalked: number; // cm
  distanceSprinted: number;
  jumps: number;
  damageDealt: number;
  damageTaken: number;
  foodEaten: number;
  timeSinceLastDeath: number;
  fishCaught: number;
  animalsBred: number;
  // Raw stats for detailed view
  raw: MinecraftStats;
}

export interface ServerStatus {
  online: boolean;
  players: {
    online: number;
    max: number;
    list: Array<{ name: string; uuid: string }>;
  };
  version: string;
  motd: string;
  tps?: number;
  favicon?: string;
}

export interface LeaderboardEntry {
  uuid: string;
  name: string;
  value: number;
}

export interface LeaderboardCategory {
  id: string;
  label: string;
  icon: string;
  unit?: string;
  entries: LeaderboardEntry[];
}
