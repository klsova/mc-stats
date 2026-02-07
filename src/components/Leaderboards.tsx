"use client";

import { useEffect, useState } from "react";
import type { LeaderboardCategory } from "@/types";

function formatValue(value: number, unit?: string): string {
  if (unit === "ticks") {
    const totalSeconds = Math.floor(value / 20);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    if (days > 0) return `${days}d ${hours}h`;
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
  }
  if (unit === "cm") {
    const km = value / 100_000;
    return km >= 1 ? `${km.toFixed(1)} km` : `${Math.floor(value / 100)} m`;
  }
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toLocaleString();
}

export function Leaderboards() {
  const [categories, setCategories] = useState<LeaderboardCategory[]>([]);
  const [activeTab, setActiveTab] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLeaderboards() {
      try {
        const res = await fetch("/api/leaderboard");
        if (!res.ok) throw new Error();
        const data: LeaderboardCategory[] = await res.json();
        setCategories(data);
        if (data.length > 0) setActiveTab(data[0].id);
      } catch {
        console.error("Failed to fetch leaderboards");
      } finally {
        setLoading(false);
      }
    }
    fetchLeaderboards();
  }, []);

  if (loading) {
    return (
      <div className="rounded-2xl bg-obsidian/60 backdrop-blur-sm border border-stone/40 p-6">
        <div className="animate-pulse space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-10 bg-stone/20 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  const active = categories.find((c) => c.id === activeTab);

  return (
    <div className="rounded-2xl bg-obsidian/60 backdrop-blur-sm border border-stone/30 overflow-hidden">
      {/* Category tabs */}
      <div className="flex overflow-x-auto border-b border-stone/20 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id)}
            className={`flex items-center gap-2 px-5 py-3.5 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
              activeTab === cat.id
                ? "border-diamond text-diamond bg-diamond/5"
                : "border-transparent text-iron hover:text-quartz hover:bg-stone/10"
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Leaderboard entries */}
      <div className="p-4">
        {active && active.entries.length > 0 ? (
          <div className="space-y-1.5">
            {active.entries.map((entry, i) => {
              const maxVal = active.entries[0]?.value || 1;
              const pct = (entry.value / maxVal) * 100;

              return (
                <div
                  key={entry.uuid}
                  className="group relative flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-stone/10 transition-colors"
                >
                  {/* Bar background */}
                  <div className="absolute inset-0 rounded-lg overflow-hidden">
                    <div
                      className={`h-full bar-animated ${
                        i === 0
                          ? "bg-diamond/8"
                          : i === 1
                            ? "bg-diamond/5"
                            : i === 2
                              ? "bg-diamond/3"
                              : "bg-stone/5"
                      }`}
                      style={{
                        width: `${pct}%`,
                        animationDelay: `${i * 80}ms`,
                      }}
                    />
                  </div>

                  {/* Rank */}
                  <span
                    className={`relative z-10 w-7 text-center font-mono text-sm font-bold ${
                      i === 0
                        ? "text-gold"
                        : i === 1
                          ? "text-iron"
                          : i === 2
                            ? "text-netherite"
                            : "text-cobble"
                    }`}
                  >
                    {i + 1}
                  </span>

                  {/* Player head */}
                  <div className="relative z-10 w-7 h-7 rounded overflow-hidden bg-deepslate shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://mc-heads.net/avatar/${entry.uuid}/28`}
                      alt={entry.name}
                      width={28}
                      height={28}
                      className="pixelated"
                    />
                  </div>

                  {/* Name */}
                  <span className="relative z-10 flex-1 text-sm font-medium text-quartz group-hover:text-white transition-colors truncate">
                    {entry.name}
                  </span>

                  {/* Value */}
                  <span className="relative z-10 font-mono text-sm text-diamond font-semibold">
                    {formatValue(entry.value, active.unit)}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-iron text-sm text-center py-8">
            No data available yet.
          </p>
        )}
      </div>
    </div>
  );
}
