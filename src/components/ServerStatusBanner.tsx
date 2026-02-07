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
      <div className="rounded-2xl bg-obsidian/60 backdrop-blur-sm border border-stone/40 p-6 animate-pulse">
        <div className="h-6 w-48 bg-stone/30 rounded" />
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
      className={`relative rounded-2xl backdrop-blur-sm border p-6 overflow-hidden transition-colors ${
        isOnline
          ? "bg-obsidian/60 border-emerald/20"
          : "bg-obsidian/60 border-redstone/20"
      }`}
    >
      {/* Subtle gradient accent */}
      <div
        className={`absolute inset-0 opacity-5 ${
          isOnline
            ? "bg-gradient-to-br from-emerald to-transparent"
            : "bg-gradient-to-br from-redstone to-transparent"
        }`}
      />

      <div className="relative z-10 flex flex-wrap items-center gap-6">
        {/* Online/Offline indicator */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div
              className={`w-3 h-3 rounded-full ${
                isOnline ? "bg-emerald pulse-online" : "bg-redstone"
              }`}
            />
          </div>
          <span
            className={`font-display font-bold text-lg tracking-tight ${
              isOnline ? "text-emerald" : "text-redstone"
            }`}
          >
            {isOnline ? "ONLINE" : "OFFLINE"}
          </span>
        </div>

        {/* Divider */}
        <div className="w-px h-8 bg-stone/40 hidden sm:block" />

        {/* Player count */}
        {isOnline && status && (
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-iron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span className="font-mono text-sm text-quartz">
              <span className="text-white font-semibold">{status.players.online}</span>
              <span className="text-iron">/{status.players.max}</span>
            </span>
          </div>
        )}

        {/* Version */}
        {isOnline && status && (
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono px-2 py-1 rounded-md bg-stone/30 text-iron">
              {status.version}
            </span>
          </div>
        )}

        {/* TPS */}
        {status?.tps != null && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-iron">TPS</span>
            <span className={`font-mono font-semibold text-sm ${tpsColor}`}>
              {status.tps.toFixed(1)}
            </span>
          </div>
        )}

        {/* Server IP (right aligned) */}
        <div className="ml-auto">
          <code className="text-xs font-mono px-3 py-1.5 rounded-lg bg-deepslate border border-stone/30 text-diamond select-all cursor-pointer hover:border-diamond/30 transition-colors">
            {process.env.NEXT_PUBLIC_SERVER_IP || "localhost"}
          </code>
        </div>
      </div>

      {/* Online players list */}
      {isOnline && status && status.players.list.length > 0 && (
        <div className="relative z-10 mt-4 pt-4 border-t border-stone/20">
          <div className="flex flex-wrap gap-2">
            {status.players.list.map((player) => (
              <div
                key={player.uuid}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-deepslate/60 border border-stone/20"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://mc-heads.net/avatar/${player.uuid}/24`}
                  alt={player.name}
                  width={16}
                  height={16}
                  className="pixelated rounded-sm"
                />
                <span className="text-sm text-quartz">{player.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
