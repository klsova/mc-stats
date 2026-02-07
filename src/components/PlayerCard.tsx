"use client";

import Link from "next/link";
import type { PlayerProfile } from "@/types";

function formatPlaytime(ticks: number): string {
  const totalSeconds = Math.floor(ticks / 20);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toLocaleString();
}

interface PlayerCardProps {
  player: PlayerProfile;
  rank: number;
}

export function PlayerCard({ player, rank }: PlayerCardProps) {
  const kdr =
    player.deaths > 0
      ? (player.mobKills / player.deaths).toFixed(1)
      : player.mobKills > 0
        ? "∞"
        : "0";

  return (
    <Link
      href={`/players/${player.uuid}`}
      className="stat-card group block rounded-xl bg-obsidian/60 backdrop-blur-sm border border-stone/30 p-5 hover:border-diamond/20 transition-all"
      style={{ animationDelay: `${rank * 60}ms` }}
    >
      <div className="flex items-start gap-4">
        {/* Player head */}
        <div className="relative shrink-0">
          <div className="w-14 h-14 rounded-lg overflow-hidden bg-deepslate border border-stone/30 group-hover:border-diamond/20 transition-colors">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://mc-heads.net/avatar/${player.uuid}/56`}
              alt={player.name}
              width={56}
              height={56}
              className="pixelated"
            />
          </div>
          {/* Rank badge */}
          <div
            className={`absolute -top-2 -left-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              rank === 0
                ? "bg-gold text-void"
                : rank === 1
                  ? "bg-iron text-void"
                  : rank === 2
                    ? "bg-netherite text-quartz"
                    : "bg-stone text-iron"
            }`}
          >
            {rank + 1}
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-bold text-white text-lg truncate group-hover:text-diamond transition-colors">
            {player.name}
          </h3>
          <p className="text-xs font-mono text-iron mt-0.5">
            {formatPlaytime(player.playtime)} played
          </p>
        </div>
      </div>

      {/* Quick stats grid */}
      <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-stone/20">
        <QuickStat label="Kills" value={formatNumber(player.mobKills)} icon="⚔️" />
        <QuickStat label="Deaths" value={formatNumber(player.deaths)} icon="💀" />
        <QuickStat label="K/D" value={kdr} icon="📊" />
      </div>

      {/* Secondary stats */}
      <div className="grid grid-cols-2 gap-3 mt-3">
        <QuickStat
          label="Mined"
          value={formatNumber(player.blocksMined)}
          icon="⛏"
        />
        <QuickStat
          label="Distance"
          value={formatDistance(player.distanceWalked)}
          icon="🏃"
        />
      </div>
    </Link>
  );
}

function QuickStat({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: string;
}) {
  return (
    <div className="text-center">
      <span className="text-xs block">{icon}</span>
      <span className="font-mono text-sm text-white font-semibold block">
        {value}
      </span>
      <span className="text-[10px] text-iron uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}

function formatDistance(cm: number): string {
  const km = cm / 100_000;
  if (km >= 1) return `${km.toFixed(1)}km`;
  return `${Math.floor(cm / 100)}m`;
}
