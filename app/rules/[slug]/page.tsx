import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { rules } from "#site/content";
import { MDXContent } from "@/app/_components/mdx-content";
import { PageShell, PageHeader } from "@/app/_components/page-shell";
import { sectionBy } from "@/app/_components/sections";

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

  const section = sectionBy("rules");

  return (
    <PageShell>
      <article className="max-w-3xl mx-auto">
        <PageHeader
          title={item.title}
          description={item.description}
          gradient={section.gradient}
          backHref="/rules"
          backLabel="Back to Rules"
          eyebrow={
            <div className="flex flex-wrap gap-2">
              {item.category && (
                <span className="badge badge-soft badge-warning">{item.category}</span>
              )}
              <span className="badge badge-outline">
                {item.optional ? "Optional rule" : "Core rule"}
              </span>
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
