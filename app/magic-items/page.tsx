import Link from "next/link";
import { magicItems } from "#site/content";
import { PageShell, PageHeader } from "@/app/_components/page-shell";
import { sectionBy } from "@/app/_components/sections";

export const metadata = {
  title: "Magic Items",
  description: "Wondrous items, weapons, and artifacts",
};

const RARITY_ORDER = ["Common", "Uncommon", "Rare", "Very Rare", "Legendary", "Artifact"];

const RARITY_BADGE: Record<string, string> = {
  Common: "badge-ghost",
  Uncommon: "badge-success",
  Rare: "badge-info",
  "Very Rare": "badge-secondary",
  Legendary: "badge-warning",
  Artifact: "badge-error",
};

export default function MagicItemsPage() {
  const section = sectionBy("magic-items");
  const published = magicItems
    .filter((m) => m.published)
    .sort(
      (a, b) =>
        RARITY_ORDER.indexOf(a.rarity) - RARITY_ORDER.indexOf(b.rarity) ||
        a.title.localeCompare(b.title)
    );

  return (
    <PageShell>
      <PageHeader
        title={section.title}
        description={section.description}
        gradient={section.gradient}
        backHref="/"
        backLabel="Back to Home"
      />

      {published.length === 0 ? (
        <div className="card bg-base-200/40 border border-dashed border-base-content/15">
          <div className="card-body items-center text-center">
            <p className="text-base-content/60">No magic items available yet.</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {published.map((item) => (
            <Link
              key={item.slug}
              href={`/magic-items/${item.slugAsParams}`}
              className="card card-border bg-base-200/60 backdrop-blur-sm border-base-content/10 hover:border-success/40 hover:bg-base-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg group"
            >
              <div className="card-body">
                <div className="flex items-center justify-between gap-2">
                  <span className={`badge badge-soft ${RARITY_BADGE[item.rarity] ?? "badge-ghost"} badge-sm`}>
                    {item.rarity}
                  </span>
                  {item.attunement && (
                    <span className="badge badge-outline badge-warning badge-sm">Attunement</span>
                  )}
                </div>
                <h2 className="card-title mt-1">{item.title}</h2>
                <p className="text-xs uppercase tracking-wide text-base-content/50">
                  {item.type}
                </p>
                {item.description && (
                  <p className="text-base-content/60 group-hover:text-base-content/80 transition-colors text-sm">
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
