import { ServerStatusBanner } from "@/components/ServerStatusBanner";
import { PlayerGrid } from "@/components/PlayerGrid";
import { Leaderboards } from "@/components/Leaderboards";

const serverName = process.env.NEXT_PUBLIC_SERVER_NAME || "MC Server";

export default function Home() {
  return (
    <main className="relative min-h-screen grid-bg">
      {/* Hero / Header */}
      <header className="relative pt-12 pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Title */}
          <div className="mb-8">
            <h1 className="font-display font-black text-4xl md:text-5xl lg:text-6xl tracking-tight">
              <span className="text-white">{serverName}</span>
              <span className="text-diamond ml-3 opacity-80">STATS</span>
            </h1>
            <p className="mt-2 text-iron text-sm font-mono">
              Real-time player statistics and leaderboards
            </p>
          </div>

          {/* Server status */}
          <ServerStatusBanner />
        </div>
      </header>

      {/* Main content */}
      <div className="px-6 pb-16">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Leaderboards section */}
          <section>
            <SectionHeader
              title="Leaderboards"
              subtitle="Who's on top?"
              icon="🏆"
            />
            <Leaderboards />
          </section>

          {/* Players section */}
          <section>
            <SectionHeader
              title="Players"
              subtitle="Everyone who has joined"
              icon="👥"
            />
            <PlayerGrid />
          </section>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-stone/20 py-6 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <p className="text-xs text-cobble font-mono">
            Stats update every 60 seconds
          </p>
          <p className="text-xs text-cobble">
            Powered by{" "}
            <span className="text-iron">PaperMC</span>
            {" · "}
            <span className="text-iron">Next.js</span>
          </p>
        </div>
      </footer>
    </main>
  );
}

function SectionHeader({
  title,
  subtitle,
  icon,
}: {
  title: string;
  subtitle: string;
  icon: string;
}) {
  return (
    <div className="flex items-end gap-3 mb-6">
      <span className="text-2xl">{icon}</span>
      <div>
        <h2 className="font-display font-bold text-xl text-white tracking-tight">
          {title}
        </h2>
        <p className="text-xs text-iron font-mono">{subtitle}</p>
      </div>
    </div>
  );
}
