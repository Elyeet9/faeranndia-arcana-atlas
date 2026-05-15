import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { spells } from "#site/content";
import { MDXContent } from "@/app/_components/mdx-content";
import { PageShell, PageHeader } from "@/app/_components/page-shell";
import { sectionBy } from "@/app/_components/sections";
import { getCrossRefs } from "@/app/_components/cross-refs";
import { LevelBackground } from "@/app/_components/level-background";

type Props = { params: Promise<{ slug: string }> };

const getSpell = (slug: string) =>
  spells.find((s) => s.slugAsParams === slug && s.published);

export function generateStaticParams() {
  return spells.filter((s) => s.published).map((s) => ({ slug: s.slugAsParams }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getSpell(slug);
  if (!item) return {};
  return { title: item.title, description: item.description };
}

const componentsLabel = (c: { verbal: boolean; somatic: boolean; material?: string }) => {
  const parts: string[] = [];
  if (c.verbal) parts.push("V");
  if (c.somatic) parts.push("S");
  if (c.material) parts.push(`M (${c.material})`);
  return parts.length ? parts.join(", ") : "None";
};

export default async function SpellPage({ params }: Props) {
  const { slug } = await params;
  const item = getSpell(slug);
  if (!item) notFound();

  const section = sectionBy("spells");

  return (
    <PageShell>
      <LevelBackground level={item.level} />
      <article className="max-w-3xl mx-auto">
        <PageHeader
          title={item.title}
          description={item.description}
          gradient={section.gradient}
          backHref="/spells"
          backLabel="Back to Spells"
          eyebrow={
            <div className="flex flex-wrap gap-2">
              <span className="badge badge-soft badge-secondary">
                {item.level === 0 ? "Cantrip" : `Level ${item.level}`}
              </span>
              <span className="badge badge-outline">{item.school}</span>
              {item.ritual && <span className="badge badge-soft badge-warning">Ritual</span>}
              {item.concentration && (
                <span className="badge badge-soft badge-warning">Concentration</span>
              )}
            </div>
          }
        />

        <div className="card bg-base-200/60 border border-base-content/10 mb-10">
          <div className="card-body">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Stat label="Casting Time" value={item.castingTime} />
              <Stat label="Range" value={item.range} />
              <Stat label="Components" value={componentsLabel(item.components)} />
              <Stat label="Duration" value={item.duration} />
              <div className="sm:col-span-2">
                <dt className="text-xs uppercase tracking-wide text-base-content/50 font-semibold mb-1">
                  Classes
                </dt>
                <dd className="flex flex-wrap gap-1.5">
                  {item.classes.map((c) => (
                    <span key={c} className="badge badge-ghost badge-sm">
                      {c}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <article className="mdx-body">
          <MDXContent code={item.body} crossRefs={getCrossRefs()} />
        </article>
      </article>
    </PageShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-base-content/50 font-semibold">
        {label}
      </dt>
      <dd className="text-base-content">{value}</dd>
    </div>
  );
}
