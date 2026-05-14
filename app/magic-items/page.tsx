import Link from "next/link";
import { magicItems } from "#site/content";
import { PageShell, BackLink } from "@/app/_components/page-shell";

export const metadata = {
  title: "Magic Items",
  description: "Wondrous items, weapons, and artifacts",
};

const rarityOrder = ["Common", "Uncommon", "Rare", "Very Rare", "Legendary", "Artifact"];

export default function MagicItemsPage() {
  const published = magicItems
    .filter((m) => m.published)
    .sort(
      (a, b) =>
        rarityOrder.indexOf(a.rarity) - rarityOrder.indexOf(b.rarity) ||
        a.title.localeCompare(b.title)
    );

  return (
    <PageShell>
      <div className="mb-12">
        <BackLink href="/" label="Back to Home" />
        <h1 className="text-4xl md:text-6xl font-bold text-white mt-2 mb-4 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-green-400 to-emerald-400">
          Magic Items
        </h1>
        <p className="text-xl text-slate-300 max-w-2xl">
          Wondrous items, weapons, and artifacts
        </p>
      </div>

      {published.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-slate-400 text-lg">No magic items available yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
          {published.map((item) => (
            <Link
              key={item.slug}
              href={`/magic-items/${item.slugAsParams}`}
              className="group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-emerald-500/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-green-500 opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300" />
              <div className="relative">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs uppercase tracking-wide text-emerald-300/80 font-semibold">
                    {item.rarity}
                  </span>
                  {item.attunement && (
                    <span className="text-xs text-amber-300/80">Attunement</span>
                  )}
                </div>
                <h2 className="text-2xl font-bold text-white mb-1">{item.title}</h2>
                <p className="text-xs text-slate-500 mb-3">{item.type}</p>
                {item.description && (
                  <p className="text-slate-400 group-hover:text-slate-300 transition-colors">
                    {item.description}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </PageShell>
  );
}
