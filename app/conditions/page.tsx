import Link from "next/link";
import { conditions } from "#site/content";
import { PageShell, BackLink } from "@/app/_components/page-shell";

export const metadata = {
  title: "Conditions",
  description: "New status effects and conditions for your game",
};

export default function ConditionsPage() {
  const published = conditions
    .filter((c) => c.published)
    .sort((a, b) => a.title.localeCompare(b.title));

  return (
    <PageShell>
      <div className="mb-12">
        <BackLink href="/" label="Back to Home" />
        <h1 className="text-4xl md:text-6xl font-bold text-white mt-2 mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400">
          Conditions
        </h1>
        <p className="text-xl text-slate-300 max-w-2xl">
          New status effects and conditions for your game
        </p>
      </div>

      {published.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-slate-400 text-lg">No conditions available yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
          {published.map((condition) => (
            <Link
              key={condition.slug}
              href={`/conditions/${condition.slugAsParams}`}
              className="group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-3xl">💫</div>
                  <h2 className="text-2xl font-bold text-white">{condition.title}</h2>
                </div>
                {condition.summary ? (
                  <p className="text-slate-400 group-hover:text-slate-300 transition-colors">
                    {condition.summary}
                  </p>
                ) : (
                  condition.description && (
                    <p className="text-slate-400 group-hover:text-slate-300 transition-colors">
                      {condition.description}
                    </p>
                  )
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </PageShell>
  );
}
