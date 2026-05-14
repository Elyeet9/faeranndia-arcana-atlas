import { spells } from "#site/content";
import { PageShell, BackLink } from "@/app/_components/page-shell";
import { SpellList } from "./_components/spell-list";

export const metadata = {
  title: "Spells",
  description: "Homebrew spells for all your magical needs",
};

export default function SpellsPage() {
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
      classes: s.classes,
    }))
    .sort((a, b) => a.level - b.level || a.title.localeCompare(b.title));

  return (
    <PageShell>
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <BackLink href="/" label="Back to Home" />
          <h1 className="text-4xl md:text-6xl font-bold text-white mt-2 mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400">
            Spells
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl">
            Homebrew spells for all your magical needs
          </p>
        </div>

        <SpellList spells={published} />
      </div>
    </PageShell>
  );
}
