import { NextResponse } from "next/server";
import { getAllPlayerProfiles } from "@/lib/mc-stats";
import type { LeaderboardCategory } from "@/types";

export const revalidate = 60;

export async function GET() {
  try {
    const profiles = await getAllPlayerProfiles();

    const categories: LeaderboardCategory[] = [
      {
        id: "playtime",
        label: "Playtime",
        icon: "⏱",
        unit: "ticks",
        entries: profiles
          .sort((a, b) => b.playtime - a.playtime)
          .slice(0, 10)
          .map((p) => ({ uuid: p.uuid, name: p.name, value: p.playtime })),
      },
      {
        id: "mob_kills",
        label: "Mob Kills",
        icon: "⚔️",
        entries: profiles
          .sort((a, b) => b.mobKills - a.mobKills)
          .slice(0, 10)
          .map((p) => ({ uuid: p.uuid, name: p.name, value: p.mobKills })),
      },
      {
        id: "deaths",
        label: "Deaths",
        icon: "💀",
        entries: profiles
          .sort((a, b) => b.deaths - a.deaths)
          .slice(0, 10)
          .map((p) => ({ uuid: p.uuid, name: p.name, value: p.deaths })),
      },
      {
        id: "blocks_mined",
        label: "Blocks Mined",
        icon: "⛏",
        entries: profiles
          .sort((a, b) => b.blocksMined - a.blocksMined)
          .slice(0, 10)
          .map((p) => ({
            uuid: p.uuid,
            name: p.name,
            value: p.blocksMined,
          })),
      },
      {
        id: "distance",
        label: "Distance Walked",
        icon: "🏃",
        unit: "cm",
        entries: profiles
          .sort((a, b) => b.distanceWalked - a.distanceWalked)
          .slice(0, 10)
          .map((p) => ({
            uuid: p.uuid,
            name: p.name,
            value: p.distanceWalked,
          })),
      },
      {
        id: "player_kills",
        label: "Player Kills",
        icon: "🗡",
        entries: profiles
          .sort((a, b) => b.playerKills - a.playerKills)
          .slice(0, 10)
          .map((p) => ({
            uuid: p.uuid,
            name: p.name,
            value: p.playerKills,
          })),
      },
    ];

    return NextResponse.json(categories);
  } catch (error) {
    console.error("Leaderboard API error:", error);
    return NextResponse.json([], { status: 500 });
  }
}
