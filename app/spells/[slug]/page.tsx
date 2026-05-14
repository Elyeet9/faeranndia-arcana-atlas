import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { spells } from "#site/content";
import { MDXContent } from "@/app/_components/mdx-content";
import { PageShell, BackLink } from "@/app/_components/page-shell";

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

  return (
    <PageShell>
      <div className="max-w-3xl mx-auto">
        <BackLink href="/spells" label="Back to Spells" />
        <div className="flex flex-wrap items-center gap-3 mt-2 mb-2">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400">
            {item.title}
          </h1>
        </div>
        <p className="text-sm uppercase tracking-wide text-purple-300/80 font-semibold mb-2">
          {item.level === 0 ? "Cantrip" : `Level ${item.level}`} • {item.school}
        </p>
        {item.description && (
          <p className="text-lg text-slate-300 mb-8">{item.description}</p>
        )}

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 p-6 rounded-xl bg-slate-800/50 border border-slate-700">
          <Stat label="Casting Time" value={item.castingTime} />
          <Stat label="Range" value={item.range} />
          <Stat label="Components" value={componentsLabel(item.components)} />
          <Stat label="Duration" value={item.duration} />
          <Stat label="Ritual" value={item.ritual ? "Yes" : "No"} />
          <Stat label="Concentration" value={item.concentration ? "Yes" : "No"} />
          <div className="sm:col-span-2">
            <dt className="text-xs uppercase tracking-wide text-slate-500 font-semibold">
              Classes
            </dt>
            <dd className="text-slate-200">{item.classes.join(", ")}</dd>
          </div>
        </dl>

        <article className="mdx-body">
          <MDXContent code={item.body} />
        </article>
      </div>
    </PageShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-slate-500 font-semibold">
        {label}
      </dt>
      <dd className="text-slate-200">{value}</dd>
    </div>
  );
}
