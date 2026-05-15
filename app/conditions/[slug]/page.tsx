import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { conditions } from "#site/content";
import { MDXContent } from "@/app/_components/mdx-content";
import { PageShell, PageHeader } from "@/app/_components/page-shell";
import { sectionBy } from "@/app/_components/sections";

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

  const section = sectionBy("conditions");

  return (
    <PageShell>
      <article className="max-w-3xl mx-auto">
        <PageHeader
          title={item.title}
          description={item.description}
          gradient={section.gradient}
          backHref="/conditions"
          backLabel="Back to Conditions"
        />

        {item.summary && (
          <div role="alert" className="alert alert-info alert-soft mb-8">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              className="h-5 w-5 shrink-0 stroke-current"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div>
              <p className="text-xs uppercase tracking-wide text-base-content/60 font-semibold">
                Summary
              </p>
              <p>{item.summary}</p>
            </div>
          </div>
        )}

        <article className="mdx-body">
          <MDXContent code={item.body} />
        </article>
      </article>
    </PageShell>
  );
}
