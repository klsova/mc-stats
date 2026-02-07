import { NextResponse } from "next/server";
import { getAllPlayerProfiles } from "@/lib/mc-stats";

export const revalidate = 60; // Refresh every minute

export async function GET() {
  try {
    const profiles = await getAllPlayerProfiles();

    // Sort by playtime descending
    profiles.sort((a, b) => b.playtime - a.playtime);

    return NextResponse.json(profiles);
  } catch (error) {
    console.error("Player stats API error:", error);
    return NextResponse.json([], { status: 500 });
  }
}
