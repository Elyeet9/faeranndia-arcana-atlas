import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { classes } from "#site/content";
import { MDXContent } from "@/app/_components/mdx-content";
import { PageShell, PageHeader } from "@/app/_components/page-shell";
import { sectionBy } from "@/app/_components/sections";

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

  const section = sectionBy("classes");

  return (
    <PageShell>
      <article className="max-w-3xl mx-auto">
        <PageHeader
          title={item.title}
          description={item.description}
          gradient={section.gradient}
          backHref="/classes"
          backLabel="Back to Classes"
        />

        <div className="card bg-base-200/60 border border-base-content/10 mb-10">
          <div className="card-body">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
          </div>
        </div>

        <article className="mdx-body">
          <MDXContent code={item.body} />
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
