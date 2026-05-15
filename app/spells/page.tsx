import { Suspense } from "react";
import { spells } from "#site/content";
import { PageShell, PageHeader } from "@/app/_components/page-shell";
import { sectionBy } from "@/app/_components/sections";
import { SpellList } from "./_components/spell-list";

export const metadata = {
  title: "Spells",
  description: "Homebrew spells for all your magical needs",
};

export default function SpellsPage() {
  const section = sectionBy("spells");
  const published = spells
    .filter((s) => s.published)
    .map((s) => ({
      slug: s.slug,
      slugAsParams: s.slugAsParams,
      title: s.title,
      description: s.description,
      level: s.level,
      school: s.school,
      castingTime: s.castingTime,
      range: s.range,
      duration: s.duration,
      ritual: s.ritual,
      concentration: s.concentration,
      components: s.components,
      classes: s.classes,
    }))
    .sort((a, b) => a.level - b.level || a.title.localeCompare(b.title));

  return (
    <PageShell>
      <PageHeader
        title={section.title}
        description={section.description}
        gradient={section.gradient}
        backHref="/"
        backLabel="Back to Home"
      />
      <Suspense fallback={null}>
        <SpellList spells={published} />
      </Suspense>
    </PageShell>
  );
}
