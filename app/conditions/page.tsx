import Link from "next/link";
import { GiAura } from "react-icons/gi";
import { conditions } from "#site/content";
import { PageShell, PageHeader } from "@/app/_components/page-shell";
import { sectionBy } from "@/app/_components/sections";

export const metadata = {
  title: "Conditions",
  description: "New status effects and conditions for your game",
};

export default function ConditionsPage() {
  const section = sectionBy("conditions");
  const published = conditions
    .filter((c) => c.published)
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
            <p className="text-base-content/60">No conditions available yet.</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {published.map((condition) => (
            <Link
              key={condition.slug}
              href={`/conditions/${condition.slugAsParams}`}
              className="card card-border bg-base-200/60 backdrop-blur-sm border-base-content/10 hover:border-info/40 hover:bg-base-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg group"
            >
              <div className="card-body">
                <div className="flex items-center gap-3">
                  <GiAura aria-hidden="true" className="size-6 text-base-content/80" />
                  <h2 className="card-title">{condition.title}</h2>
                </div>
                {(condition.summary || condition.description) && (
                  <p className="text-base-content/60 group-hover:text-base-content/80 transition-colors text-sm">
                    {condition.summary || condition.description}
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
