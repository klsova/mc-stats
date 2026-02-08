"use client";

import { useEffect, useState } from "react";
import type { ServerStatus } from "@/types";

export function ServerStatusBanner() {
  const [status, setStatus] = useState<(ServerStatus & { tps?: number }) | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchStatus() {
      try {
        const res = await fetch("/api/server-status");
        if (!res.ok) throw new Error();
        setStatus(await res.json());
        setError(false);
      } catch {
        setError(true);
      }
    }

    fetchStatus();
    const interval = setInterval(fetchStatus, 15_000);
    return () => clearInterval(interval);
  }, []);

  if (!status && !error) {
    return (
      <div className="rounded-xl bg-gradient-to-br from-obsidian to-deepslate border border-stone/30 p-5 animate-pulse">
        <div className="flex items-center gap-4">
          <div className="w-2.5 h-2.5 rounded-full bg-stone/30" />
          <div className="h-4 w-32 bg-stone/20 rounded" />
          <div className="h-4 w-20 bg-stone/20 rounded ml-auto" />
        </div>
      </div>
    );
  }

  const isOnline = status?.online ?? false;
  const tpsColor =
    status?.tps && status.tps >= 19
      ? "text-emerald"
      : status?.tps && status.tps >= 15
        ? "text-gold"
        : "text-redstone";

  return (
    <div
      className={`rounded-xl border backdrop-blur-sm transition-all duration-500 ${
        isOnline
          ? "bg-gradient-to-br from-obsidian/90 to-deepslate/90 border-stone/30 shadow-lg shadow-emerald/5"
          : "bg-gradient-to-br from-obsidian/90 to-deepslate/90 border-redstone/40 shadow-lg shadow-redstone/5"
      }`}
    >
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-5 text-sm">
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <div
                className={`w-2.5 h-2.5 rounded-full ${
                  isOnline ? "bg-emerald" : "bg-redstone"
                }`}
              />
              {isOnline && (
                <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-emerald animate-ping opacity-40" />
              )}
            </div>
            <span
              className={`font-semibold tracking-wide ${
                isOnline ? "text-emerald" : "text-redstone"
              }`}
            >
              {isOnline ? "Online" : "Offline"}
            </span>
          </div>

          {isOnline && status && (
            <>
              <div className="w-px h-5 bg-stone/30" />

              <div className="flex items-center gap-2">
                <span className="text-xs text-iron/60 uppercase tracking-wider">
                  Players
                </span>
                <span className="font-mono text-base font-semibold text-white tabular-nums">
                  {status.players.online}
                </span>
                <span className="text-iron/60">/</span>
                <span className="font-mono text-sm text-iron/80 tabular-nums">
                  {status.players.max}
                </span>
              </div>

              <div className="px-2.5 py-1 rounded-md bg-deepslate/80 border border-stone/20">
                <span className="font-mono text-xs text-iron/90">
                  {status.version}
                </span>
              </div>
            </>
          )}

          {status?.tps != null && (
            <>
              <div className="w-px h-5 bg-stone/30" />
              <div className="flex items-center gap-2">
                <span className="text-xs text-iron/60 uppercase tracking-wider">
                  TPS
                </span>
                <span className={`font-mono text-base font-bold tabular-nums ${tpsColor}`}>
                  {status.tps.toFixed(1)}
                </span>
              </div>
            </>
          )}

          <div className="ml-auto">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-deepslate/60 border border-diamond/20 hover:border-diamond/40 transition-colors group">
              <div className="w-1.5 h-1.5 rounded-full bg-diamond/60 group-hover:bg-diamond transition-colors" />
              <code className="text-xs font-mono text-diamond/90 group-hover:text-diamond transition-colors select-all">
                {process.env.NEXT_PUBLIC_SERVER_IP || "localhost"}
              </code>
            </div>
          </div>
        </div>

        {isOnline && status && status.players.list.length > 0 && (
          <div className="mt-4 pt-4 border-t border-stone/15">
            <div className="flex items-center gap-2 mb-2.5">
              <span className="text-[10px] uppercase tracking-widest text-iron/50 font-medium">
                Online Now
              </span>
              <div className="flex-1 h-px bg-gradient-to-r from-stone/20 to-transparent" />
            </div>
            <div className="flex flex-wrap gap-2">
              {status.players.list.map((player) => (
                <div
                  key={player.uuid}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-deepslate/60 border border-stone/20 hover:border-stone/40 transition-colors group"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://mc-heads.net/avatar/${player.uuid}/20`}
                    alt={player.name}
                    width={16}
                    height={16}
                    className="pixelated rounded group-hover:scale-110 transition-transform"
                  />
                  <span className="text-quartz/90 text-xs font-medium group-hover:text-white transition-colors">
                    {player.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
