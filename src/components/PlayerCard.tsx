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
      className="group block rounded-xl bg-gradient-to-br from-obsidian to-obsidian/60 border border-stone/20 p-5 hover:border-diamond/30 transition-all duration-300 hover:shadow-lg hover:shadow-diamond/5 card-shine relative"
    >
      <div className="flex items-start gap-4">
        <div className="relative shrink-0">
          <div className="w-12 h-12 rounded-lg overflow-hidden bg-deepslate border border-stone/40 ring-2 ring-transparent group-hover:ring-diamond/20 transition-all duration-300">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://mc-heads.net/avatar/${player.uuid}/48`}
              alt={player.name}
              width={48}
              height={48}
              className="pixelated group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          {rank < 3 && (
            <div
              className={`absolute -top-2 -right-2 w-6 h-6 rounded-md flex items-center justify-center text-[11px] font-bold shadow-lg ${
                rank === 0
                  ? "bg-gradient-to-br from-gold to-yellow-600 text-void"
                  : rank === 1
                    ? "bg-gradient-to-br from-iron to-gray-400 text-void"
                    : "bg-gradient-to-br from-amber-700 to-amber-900 text-quartz"
              }`}
            >
              #{rank + 1}
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-white text-base truncate group-hover:text-diamond transition-colors duration-300">
            {player.name}
          </h3>
          <div className="flex items-center gap-2 mt-0.5">
            <div className="w-1 h-1 rounded-full bg-emerald/60" />
            <p className="text-xs font-mono text-iron/80">
              {formatPlaytime(player.playtime)} played
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-stone/10">
        <div className="space-y-2">
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-semibold text-white tabular-nums">
              {formatNumber(player.mobKills)}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-cobble/70">
              kills
            </span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-semibold text-white tabular-nums">
              {formatNumber(player.deaths)}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-cobble/70">
              deaths
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-baseline gap-1.5">
            <span className={`text-lg font-semibold tabular-nums ${
              parseFloat(kdr) >= 2 ? 'text-emerald' :
              parseFloat(kdr) >= 1 ? 'text-diamond' : 'text-white'
            }`}>
              {kdr}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-cobble/70">
              k/d
            </span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-semibold text-white tabular-nums">
              {formatNumber(player.blocksMined)}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-cobble/70">
              mined
            </span>
          </div>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-stone/10">
        <div className="flex items-center gap-1.5 text-xs">
          <span className="text-cobble/60">traveled</span>
          <div className="flex-1 h-px bg-stone/10" />
          <span className="font-mono font-medium text-quartz/90">
            {formatDistance(player.distanceWalked)}
          </span>
        </div>
      </div>
    </Link>
  );
}

function formatDistance(cm: number): string {
  const km = cm / 100_000;
  if (km >= 1) return `${km.toFixed(1)}km`;
  return `${Math.floor(cm / 100)}m`;
}
