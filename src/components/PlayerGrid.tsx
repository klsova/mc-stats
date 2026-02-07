"use client";

import { useEffect, useState } from "react";
import { PlayerCard } from "./PlayerCard";
import type { PlayerProfile } from "@/types";

export function PlayerGrid() {
  const [players, setPlayers] = useState<PlayerProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchPlayers() {
      try {
        const res = await fetch("/api/player-stats");
        if (!res.ok) throw new Error();
        setPlayers(await res.json());
      } catch {
        console.error("Failed to fetch players");
      } finally {
        setLoading(false);
      }
    }
    fetchPlayers();
  }, []);

  const filtered = players.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Search bar */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-iron"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search players..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-obsidian/60 border border-stone/30 text-quartz text-sm placeholder:text-cobble focus:outline-none focus:border-diamond/30 focus:ring-1 focus:ring-diamond/20 transition-colors"
          />
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="rounded-xl bg-obsidian/60 border border-stone/30 p-5 animate-pulse"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-lg bg-stone/20" />
                <div className="flex-1 space-y-2">
                  <div className="h-5 w-32 bg-stone/20 rounded" />
                  <div className="h-3 w-20 bg-stone/20 rounded" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-stone/20">
                {[...Array(3)].map((_, j) => (
                  <div key={j} className="h-10 bg-stone/10 rounded" />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((player, i) => (
            <div key={player.uuid} className="fade-up" style={{ animationDelay: `${i * 60}ms` }}>
              <PlayerCard player={player} rank={i} />
            </div>
          ))}
        </div>
      ) : (
        <p className="text-iron text-center py-12">
          {search ? "No players found." : "No player data available yet."}
        </p>
      )}
    </div>
  );
}
