import Link from "next/link";
import { GiSparkles } from "react-icons/gi";
import { LuArrowRight } from "react-icons/lu";
import { classes, spells, conditions, rules, magicItems } from "#site/content";
import { SECTIONS } from "./_components/sections";

const COUNT_FNS: Record<string, () => number> = {
  classes: () => classes.filter((c) => c.published).length,
  spells: () => spells.filter((s) => s.published).length,
  conditions: () => conditions.filter((c) => c.published).length,
  rules: () => rules.filter((r) => r.published).length,
  "magic-items": () => magicItems.filter((m) => m.published).length,
};

export default function Home() {
  return (
    <>
      <section className="hero py-16 md:py-24">
        <div className="hero-content text-center max-w-3xl">
          <div>
            <p className="font-display tracking-[0.4em] text-xs md:text-sm text-primary/80 mb-3">
              A HOMEBREW COMPENDIUM
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-5 title-gradient bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200">
              Faeranndia Arcana Atlas
            </h1>
            <p className="text-lg md:text-xl text-base-content/70 max-w-2xl mx-auto">
              A comprehensive collection of D&D homebrew content for your adventures —
              classes, spells, conditions, rules, and magic items.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <Link
                href="/spells"
                className="btn btn-primary btn-lg group relative overflow-hidden shadow-[0_0_24px_-6px_var(--color-primary)] hover:shadow-[0_0_36px_-4px_var(--color-primary)] hover:-translate-y-0.5 transition-all duration-300"
              >
                {/* Sweep highlight */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 -left-full w-1/2 bg-gradient-to-r from-transparent via-primary-content/30 to-transparent skew-x-12 group-hover:left-full transition-all duration-700 ease-out"
                />
                <span className="relative inline-flex items-center gap-2 font-semibold">
                  Browse Spells
                  <GiSparkles
                    aria-hidden="true"
                    className="size-5 group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300"
                  />
                </span>
              </Link>
              <Link
                href="/classes"
                className="btn btn-lg btn-ghost border border-base-content/15 hover:border-primary/50 hover:bg-base-200 transition-colors"
              >
                Explore Classes
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {SECTIONS.map((section) => {
            const count = COUNT_FNS[section.key]?.() ?? 0;
            const Icon = section.Icon;
            return (
              <Link
                key={section.href}
                href={section.href}
                className="card card-border bg-base-200/60 backdrop-blur-sm border-base-content/10 hover:border-primary/40 hover:bg-base-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg group"
              >
                <div className="card-body">
                  <div className="flex items-center justify-between mb-1">
                    <Icon aria-hidden="true" className="size-8 text-base-content/80" />
                    <div className="badge badge-ghost badge-sm">{count} entries</div>
                  </div>
                  <h2
                    className={`card-title font-display title-gradient bg-gradient-to-r ${section.gradient}`}
                  >
                    {section.title}
                  </h2>
                  <p className="text-base-content/60 group-hover:text-base-content/80 transition-colors text-sm">
                    {section.description}
                  </p>
                  <div className="card-actions justify-end mt-2">
                    <span className="text-xs text-base-content/40 inline-flex items-center gap-1 group-hover:text-primary group-hover:translate-x-0.5 transition-all">
                      Explore <LuArrowRight aria-hidden="true" className="size-3" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
