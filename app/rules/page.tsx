import Link from "next/link";
import { rules } from "#site/content";
import { PageShell, PageHeader } from "@/app/_components/page-shell";
import { sectionBy } from "@/app/_components/sections";

export const metadata = {
  title: "Rules",
  description: "Optional and variant rules to enhance gameplay",
};

export default function RulesPage() {
  const section = sectionBy("rules");
  const published = rules
    .filter((r) => r.published)
    .sort((a, b) => a.title.localeCompare(b.title));

  return (
    <PageShell>
      <PageHeader
        title={section.title}
        description={section.description}
        gradient={section.gradient}
        backHref="/"
        backLabel="Back to Home"
      />

      {published.length === 0 ? (
        <div className="card bg-base-200/40 border border-dashed border-base-content/15">
          <div className="card-body items-center text-center">
            <p className="text-base-content/60">No rules available yet.</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {published.map((rule) => (
            <Link
              key={rule.slug}
              href={`/rules/${rule.slugAsParams}`}
              className="card card-border bg-base-200/60 backdrop-blur-sm border-base-content/10 hover:border-warning/40 hover:bg-base-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg group"
            >
              <div className="card-body">
                <div className="flex items-center justify-between gap-2">
                  {rule.category ? (
                    <span className="badge badge-soft badge-warning badge-sm">
                      {rule.category}
                    </span>
                  ) : (
                    <span />
                  )}
                  {rule.optional && (
                    <span className="badge badge-outline badge-sm">Optional</span>
                  )}
                </div>
                <h2 className="card-title mt-1">{rule.title}</h2>
                {rule.description && (
                  <p className="text-base-content/60 group-hover:text-base-content/80 transition-colors text-sm">
                    {rule.description}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </PageShell>
  );
}
