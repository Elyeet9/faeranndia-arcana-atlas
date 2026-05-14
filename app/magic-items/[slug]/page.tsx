import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { magicItems } from "#site/content";
import { MDXContent } from "@/app/_components/mdx-content";
import { PageShell, BackLink } from "@/app/_components/page-shell";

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

export default async function MagicItemPage({ params }: Props) {
  const { slug } = await params;
  const item = getMagicItem(slug);
  if (!item) notFound();

  const attunement = item.attunement
    ? item.attunementRequirements
      ? `Requires attunement ${item.attunementRequirements}`
      : "Requires attunement"
    : "No attunement required";

  return (
    <PageShell>
      <div className="max-w-3xl mx-auto">
        <BackLink href="/magic-items" label="Back to Magic Items" />
        <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-2 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-green-400 to-emerald-400">
          {item.title}
        </h1>
        <p className="text-sm uppercase tracking-wide text-emerald-300/80 font-semibold mb-6">
          {item.type} • {item.rarity} • {attunement}
        </p>
        {item.description && (
          <p className="text-lg text-slate-300 mb-8">{item.description}</p>
        )}

        <article className="mdx-body">
          <MDXContent code={item.body} />
        </article>
      </div>
    </PageShell>
  );
}
