import Link from "next/link";
import { rules } from "#site/content";
import { PageShell, BackLink } from "@/app/_components/page-shell";

export const metadata = {
  title: "Rules",
  description: "Optional and variant rules to enhance gameplay",
};

export default function RulesPage() {
  const published = rules
    .filter((r) => r.published)
    .sort((a, b) => a.title.localeCompare(b.title));

  return (
    <PageShell>
      <div className="mb-12">
        <BackLink href="/" label="Back to Home" />
        <h1 className="text-4xl md:text-6xl font-bold text-white mt-2 mb-4 bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-300">
          Rules
        </h1>
        <p className="text-xl text-slate-300 max-w-2xl">
          Optional and variant rules to enhance gameplay
        </p>
      </div>

      {published.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-slate-400 text-lg">No rules available yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
          {published.map((rule) => (
            <Link
              key={rule.slug}
              href={`/rules/${rule.slugAsParams}`}
              className="group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-amber-500/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500 to-yellow-500 opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300" />
              <div className="relative">
                <div className="flex items-center justify-between mb-3">
                  {rule.category && (
                    <span className="text-xs uppercase tracking-wide text-amber-300/80 font-semibold">
                      {rule.category}
                    </span>
                  )}
                  {rule.optional && (
                    <span className="text-xs text-slate-500">Optional</span>
                  )}
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">{rule.title}</h2>
                {rule.description && (
                  <p className="text-slate-400 group-hover:text-slate-300 transition-colors">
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
