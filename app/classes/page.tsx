import Link from "next/link";
import { classes } from "#site/content";

export default function ClassesPage() {
  const publishedClasses = classes.filter((c) => c.published);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <main className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="mb-12">
          <Link
            href="/"
            className="text-amber-400 hover:text-amber-300 transition-colors mb-4 inline-block"
          >
            ← Back to Home
          </Link>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-red-400 via-orange-400 to-red-400">
            Classes
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl">
            Unique character classes with custom abilities and progression
          </p>
        </div>

        {/* Classes Grid */}
        {publishedClasses.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-slate-400 text-lg">No classes available yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
            {publishedClasses.map((classItem) => (
              <Link
                key={classItem.slug}
                href={`/classes/${classItem.slugAsParams}`}
                className="group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-red-500/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-orange-500 opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300" />
                
                <div className="relative">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-3xl">⚔️</div>
                    <h2 className="text-2xl font-bold text-white">
                      {classItem.title}
                    </h2>
                  </div>
                  
                  {classItem.description && (
                    <p className="text-slate-400 group-hover:text-slate-300 transition-colors mb-4">
                      {classItem.description}
                    </p>
                  )}
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-slate-500">
                      <span className="font-semibold text-slate-400">Hit Dice:</span>
                      <span>{classItem.hitDice}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500">
                      <span className="font-semibold text-slate-400">Primary:</span>
                      <span>{classItem.primaryAbility}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500">
                      <span className="font-semibold text-slate-400">Saves:</span>
                      <span>{classItem.savingThrows.join(", ")}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
