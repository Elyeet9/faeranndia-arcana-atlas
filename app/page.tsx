import Link from "next/link";

const categories = [
  {
    title: "Classes",
    description: "Unique character classes with custom abilities and progression",
    href: "/classes",
    icon: "⚔️",
    color: "from-red-500 to-orange-500",
  },
  {
    title: "Spells",
    description: "Homebrew spells for all your magical needs",
    href: "/spells",
    icon: "✨",
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Conditions",
    description: "New status effects and conditions for your game",
    href: "/conditions",
    icon: "💫",
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Rules",
    description: "Optional and variant rules to enhance gameplay",
    href: "/rules",
    icon: "📜",
    color: "from-amber-500 to-yellow-500",
  },
  {
    title: "Magic Items",
    description: "Wondrous items, weapons, and artifacts",
    href: "/magic-items",
    icon: "💎",
    color: "from-emerald-500 to-green-500",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <main className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200">
            Faeranndia Arcana Atlas
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            A comprehensive collection of D&D homebrew content for your adventures
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {categories.map((category) => (
            <Link
              key={category.href}
              href={category.href}
              className="group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-slate-500 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300`} />
              
              <div className="relative">
                <div className="text-4xl mb-4">{category.icon}</div>
                <h2 className="text-2xl font-bold text-white mb-2">
                  {category.title}
                </h2>
                <p className="text-slate-400 group-hover:text-slate-300 transition-colors">
                  {category.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
