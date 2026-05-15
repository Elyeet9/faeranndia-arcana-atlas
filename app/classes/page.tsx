import Link from "next/link";
import { GiCrossedSwords } from "react-icons/gi";
import { classes } from "#site/content";
import { PageShell, PageHeader } from "@/app/_components/page-shell";
import { sectionBy } from "@/app/_components/sections";

export const metadata = {
  title: "Classes",
  description: "Unique character classes with custom abilities and progression",
};

export default function ClassesPage() {
  const section = sectionBy("classes");
  const published = classes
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
        <EmptyState label="No classes available yet." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {published.map((classItem) => (
            <Link
              key={classItem.slug}
              href={`/classes/${classItem.slugAsParams}`}
              className="card card-border bg-base-200/60 backdrop-blur-sm border-base-content/10 hover:border-primary/40 hover:bg-base-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg group"
            >
              <div className="card-body">
                <div className="flex items-center gap-3">
                  <GiCrossedSwords aria-hidden="true" className="size-6 text-base-content/80" />
                  <h2 className="card-title">{classItem.title}</h2>
                </div>
                {classItem.description && (
                  <p className="text-base-content/60 group-hover:text-base-content/80 transition-colors text-sm">
                    {classItem.description}
                  </p>
                )}
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="badge badge-outline badge-sm">
                    HD {classItem.hitDice}
                  </span>
                  <span className="badge badge-soft badge-primary badge-sm">
                    {classItem.primaryAbility}
                  </span>
                </div>
                <p className="text-xs text-base-content/50 mt-2">
                  <span className="font-semibold text-base-content/70">Saves:</span>{" "}
                  {classItem.savingThrows.join(", ")}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </PageShell>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="card bg-base-200/40 border border-dashed border-base-content/15">
      <div className="card-body items-center text-center">
        <p className="text-base-content/60">{label}</p>
      </div>
    </div>
  );
}
