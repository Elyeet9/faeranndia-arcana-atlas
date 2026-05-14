import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { classes } from "#site/content";
import { MDXContent } from "@/app/_components/mdx-content";
import { PageShell, BackLink } from "@/app/_components/page-shell";

type Props = { params: Promise<{ slug: string }> };

const getClass = (slug: string) =>
  classes.find((c) => c.slugAsParams === slug && c.published);

export function generateStaticParams() {
  return classes.filter((c) => c.published).map((c) => ({ slug: c.slugAsParams }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getClass(slug);
  if (!item) return {};
  return { title: item.title, description: item.description };
}

export default async function ClassPage({ params }: Props) {
  const { slug } = await params;
  const item = getClass(slug);
  if (!item) notFound();

  return (
    <PageShell>
      <div className="max-w-3xl mx-auto">
        <BackLink href="/classes" label="Back to Classes" />
        <h1 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-2 bg-clip-text text-transparent bg-gradient-to-r from-red-400 via-orange-400 to-red-400">
          {item.title}
        </h1>
        {item.description && (
          <p className="text-lg text-slate-300 mb-8">{item.description}</p>
        )}

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 p-6 rounded-xl bg-slate-800/50 border border-slate-700">
          <Stat label="Hit Dice" value={item.hitDice} />
          <Stat label="Primary Ability" value={item.primaryAbility} />
          <Stat label="Saving Throws" value={item.savingThrows.join(", ")} />
          {item.armorProficiencies?.length ? (
            <Stat label="Armor" value={item.armorProficiencies.join(", ")} />
          ) : null}
          {item.weaponProficiencies?.length ? (
            <Stat label="Weapons" value={item.weaponProficiencies.join(", ")} />
          ) : null}
          {item.toolProficiencies?.length ? (
            <Stat label="Tools" value={item.toolProficiencies.join(", ")} />
          ) : null}
          {item.skillChoices ? (
            <Stat
              label={`Skills (choose ${item.skillChoices.choose})`}
              value={item.skillChoices.from.join(", ")}
            />
          ) : null}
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
