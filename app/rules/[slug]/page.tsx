import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { rules } from "#site/content";
import { MDXContent } from "@/app/_components/mdx-content";
import { PageShell, BackLink } from "@/app/_components/page-shell";

type Props = { params: Promise<{ slug: string }> };

const getRule = (slug: string) =>
  rules.find((r) => r.slugAsParams === slug && r.published);

export function generateStaticParams() {
  return rules.filter((r) => r.published).map((r) => ({ slug: r.slugAsParams }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getRule(slug);
  if (!item) return {};
  return { title: item.title, description: item.description };
}

export default async function RulePage({ params }: Props) {
  const { slug } = await params;
  const item = getRule(slug);
  if (!item) notFound();

  return (
    <PageShell>
      <div className="max-w-3xl mx-auto">
        <BackLink href="/rules" label="Back to Rules" />
        <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-2 bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-300">
          {item.title}
        </h1>
        <div className="flex flex-wrap items-center gap-2 mb-6 text-sm">
          {item.category && (
            <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300/90 border border-amber-500/20">
              {item.category}
            </span>
          )}
          <span className="text-slate-400">
            {item.optional ? "Optional rule" : "Core rule"}
          </span>
        </div>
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
