import { getPlayerProfile } from "@/lib/mc-stats";
import { formatPlaytime, formatDistance } from "@/lib/mc-stats";
import Link from "next/link";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ uuid: string }>;
}

export default async function PlayerPage({ params }: PageProps) {
  const { uuid } = await params;
  const player = await getPlayerProfile(uuid);

  if (!player) {
    notFound();
  }

  const stats = [
    {
      category: "General",
      icon: "📋",
      items: [
        { label: "Playtime", value: formatPlaytime(player.playtime) },
        { label: "Deaths", value: player.deaths.toLocaleString() },
        { label: "Jumps", value: player.jumps.toLocaleString() },
        { label: "Fish Caught", value: player.fishCaught.toLocaleString() },
        { label: "Animals Bred", value: player.animalsBred.toLocaleString() },
      ],
    },
    {
      category: "Combat",
      icon: "⚔️",
      items: [
        { label: "Mob Kills", value: player.mobKills.toLocaleString() },
        { label: "Player Kills", value: player.playerKills.toLocaleString() },
        { label: "Damage Dealt", value: (player.damageDealt / 10).toFixed(0) + " ❤" },
        { label: "Damage Taken", value: (player.damageTaken / 10).toFixed(0) + " ❤" },
        {
          label: "K/D Ratio",
          value:
            player.deaths > 0
              ? (player.mobKills / player.deaths).toFixed(2)
              : player.mobKills > 0
                ? "∞"
                : "0",
        },
      ],
    },
    {
      category: "Building",
      icon: "🧱",
      items: [
        { label: "Blocks Mined", value: player.blocksMined.toLocaleString() },
        { label: "Blocks Placed", value: player.blocksPlaced.toLocaleString() },
      ],
    },
    {
      category: "Movement",
      icon: "🏃",
      items: [
        { label: "Walked", value: formatDistance(player.distanceWalked) },
        { label: "Sprinted", value: formatDistance(player.distanceSprinted) },
      ],
    },
  ];

  // Top killed mobs
  const killedMobs = player.raw.stats?.["minecraft:killed"] || {};
  const topKills = Object.entries(killedMobs)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)
    .map(([mob, count]) => ({
      name: mob.replace("minecraft:", "").replace(/_/g, " "),
      count,
    }));

  // Top mined blocks
  const minedBlocks = player.raw.stats?.["minecraft:mined"] || {};
  const topMined = Object.entries(minedBlocks)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)
    .map(([block, count]) => ({
      name: block.replace("minecraft:", "").replace(/_/g, " "),
      count,
    }));

  // Top crafted items
  const craftedItems = player.raw.stats?.["minecraft:crafted"] || {};
  const topCrafted = Object.entries(craftedItems)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)
    .map(([item, count]) => ({
      name: item.replace("minecraft:", "").replace(/_/g, " "),
      count,
    }));

  return (
    <main className="relative min-h-screen grid-bg">
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-iron hover:text-diamond transition-colors mb-8"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to stats
        </Link>

        {/* Player header */}
        <div className="flex items-center gap-6 mb-10">
          <div className="w-24 h-24 rounded-xl overflow-hidden bg-deepslate border-2 border-stone/30 glow-diamond">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://mc-heads.net/avatar/${player.uuid}/96`}
              alt={player.name}
              width={96}
              height={96}
              className="pixelated"
            />
          </div>
          <div>
            <h1 className="font-display font-black text-3xl md:text-4xl text-white tracking-tight">
              {player.name}
            </h1>
            <p className="font-mono text-xs text-iron mt-1 select-all">
              {player.uuid}
            </p>
          </div>
        </div>

        {/* Stats categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {stats.map((category) => (
            <div
              key={category.category}
              className="rounded-xl bg-obsidian/60 backdrop-blur-sm border border-stone/30 p-5"
            >
              <h3 className="font-display font-bold text-white flex items-center gap-2 mb-4">
                <span>{category.icon}</span>
                {category.category}
              </h3>
              <div className="space-y-2.5">
                {category.items.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between"
                  >
                    <span className="text-sm text-iron">{item.label}</span>
                    <span className="font-mono text-sm text-quartz font-medium">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Detailed breakdowns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <DetailList title="Top Mob Kills" icon="🐲" items={topKills} />
          <DetailList title="Top Blocks Mined" icon="⛏" items={topMined} />
          <DetailList title="Top Crafted" icon="🔨" items={topCrafted} />
        </div>
      </div>
    </main>
  );
}

function DetailList({
  title,
  icon,
  items,
}: {
  title: string;
  icon: string;
  items: Array<{ name: string; count: number }>;
}) {
  if (items.length === 0) return null;

  const maxCount = items[0]?.count || 1;

  return (
    <div className="rounded-xl bg-obsidian/60 backdrop-blur-sm border border-stone/30 p-5">
      <h3 className="font-display font-bold text-white flex items-center gap-2 mb-4">
        <span>{icon}</span>
        {title}
      </h3>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={item.name} className="relative">
            <div
              className="absolute inset-0 rounded bg-diamond/5"
              style={{ width: `${(item.count / maxCount) * 100}%` }}
            />
            <div className="relative flex items-center justify-between px-2 py-1.5">
              <span className="text-xs text-quartz capitalize truncate mr-2">
                <span className="text-cobble font-mono mr-1.5">
                  {i + 1}.
                </span>
                {item.name}
              </span>
              <span className="font-mono text-xs text-diamond shrink-0">
                {item.count.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
