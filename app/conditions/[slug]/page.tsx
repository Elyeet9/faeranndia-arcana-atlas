import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { conditions } from "#site/content";
import { MDXContent } from "@/app/_components/mdx-content";
import { PageShell, BackLink } from "@/app/_components/page-shell";

type Props = { params: Promise<{ slug: string }> };

const getCondition = (slug: string) =>
  conditions.find((c) => c.slugAsParams === slug && c.published);

export function generateStaticParams() {
  return conditions.filter((c) => c.published).map((c) => ({ slug: c.slugAsParams }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getCondition(slug);
  if (!item) return {};
  return { title: item.title, description: item.description };
}

export default async function ConditionPage({ params }: Props) {
  const { slug } = await params;
  const item = getCondition(slug);
  if (!item) notFound();

  return (
    <PageShell>
      <div className="max-w-3xl mx-auto">
        <BackLink href="/conditions" label="Back to Conditions" />
        <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400">
          {item.title}
        </h1>
        {item.description && (
          <p className="text-lg text-slate-300 mb-6">{item.description}</p>
        )}
        {item.summary && (
          <div className="mb-8 p-4 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-200">
            <span className="text-xs uppercase tracking-wide text-slate-500 font-semibold block mb-1">
              Summary
            </span>
            {item.summary}
          </div>
        )}

        <article className="mdx-body">
          <MDXContent code={item.body} />
        </article>
      </div>
    </PageShell>
  );
}
