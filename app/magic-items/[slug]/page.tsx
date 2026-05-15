import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { magicItems } from "#site/content";
import { MDXContent } from "@/app/_components/mdx-content";
import { PageShell, PageHeader } from "@/app/_components/page-shell";
import { sectionBy } from "@/app/_components/sections";

type Props = { params: Promise<{ slug: string }> };

const getMagicItem = (slug: string) =>
  magicItems.find((m) => m.slugAsParams === slug && m.published);

export function generateStaticParams() {
  return magicItems.filter((m) => m.published).map((m) => ({ slug: m.slugAsParams }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getMagicItem(slug);
  if (!item) return {};
  return { title: item.title, description: item.description };
}

const RARITY_BADGE: Record<string, string> = {
  Common: "badge-ghost",
  Uncommon: "badge-success",
  Rare: "badge-info",
  "Very Rare": "badge-secondary",
  Legendary: "badge-warning",
  Artifact: "badge-error",
};

export default async function MagicItemPage({ params }: Props) {
  const { slug } = await params;
  const item = getMagicItem(slug);
  if (!item) notFound();

  const section = sectionBy("magic-items");

  return (
    <PageShell>
      <article className="max-w-3xl mx-auto">
        <PageHeader
          title={item.title}
          description={item.description}
          gradient={section.gradient}
          backHref="/magic-items"
          backLabel="Back to Magic Items"
          eyebrow={
            <div className="flex flex-wrap gap-2">
              <span className={`badge badge-soft ${RARITY_BADGE[item.rarity] ?? "badge-ghost"}`}>
                {item.rarity}
              </span>
              <span className="badge badge-outline">{item.type}</span>
              {item.attunement && (
                <span className="badge badge-soft badge-warning">
                  {item.attunementRequirements
                    ? `Attunement ${item.attunementRequirements}`
                    : "Requires attunement"}
                </span>
              )}
            </div>
          }
        />

        <article className="mdx-body">
          <MDXContent code={item.body} />
        </article>
      </article>
    </PageShell>
  );
}
