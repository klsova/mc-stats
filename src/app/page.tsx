import { ServerStatusBanner } from "@/components/ServerStatusBanner";
import { PlayerGrid } from "@/components/PlayerGrid";
import { Leaderboards } from "@/components/Leaderboards";

const serverName = process.env.NEXT_PUBLIC_SERVER_NAME || "MC Server";

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="relative pt-16 pb-8 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-deepslate/40 to-transparent pointer-events-none" />
        <div className="max-w-6xl mx-auto relative">
          <div className="inline-flex items-baseline gap-3 mb-6">
            <h1 className="font-bold text-4xl text-white tracking-tight">
              {serverName}
            </h1>
            <span className="text-iron font-medium text-lg tracking-wide">
              / stats
            </span>
          </div>

          <ServerStatusBanner />
        </div>
      </header>

      <div className="px-6 pb-16">
        <div className="max-w-6xl mx-auto space-y-12">
          <section>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-stone/40 to-transparent" />
              <h2 className="font-semibold text-xs uppercase tracking-widest text-iron/80 px-4">
                Leaderboards
              </h2>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-stone/40 to-transparent" />
            </div>
            <Leaderboards />
          </section>

          <section>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-stone/40 to-transparent" />
              <h2 className="font-semibold text-xs uppercase tracking-widest text-iron/80 px-4">
                All Players
              </h2>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-stone/40 to-transparent" />
            </div>
            <PlayerGrid />
          </section>
        </div>
      </div>

      <footer className="relative mt-12 border-t border-stone/20 py-6 px-6">
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent pointer-events-none" />
        <div className="max-w-6xl mx-auto relative flex items-center justify-between">
          <p className="text-xs text-cobble/60 font-mono">
            <span className="text-diamond/40">●</span> Live data · updates every 60s
          </p>
          <div className="text-xs text-cobble/40 font-mono">
            {new Date().getFullYear()}
          </div>
        </div>
      </footer>
    </main>
  );
}
