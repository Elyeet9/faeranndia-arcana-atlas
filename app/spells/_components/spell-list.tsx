"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Spell } from "#site/content";

type SpellRow = Pick<
  Spell,
  | "slug"
  | "slugAsParams"
  | "title"
  | "description"
  | "level"
  | "school"
  | "castingTime"
  | "range"
  | "duration"
  | "ritual"
  | "concentration"
  | "classes"
>;

const SCHOOLS = [
  "Abjuration",
  "Conjuration",
  "Divination",
  "Enchantment",
  "Evocation",
  "Illusion",
  "Necromancy",
  "Transmutation",
] as const;

const ordinalSuffix = (n: number) => {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return "th";
  switch (n % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
};

const levelTabLabel = (level: number) =>
  level === 0 ? "Cantrip" : `${level}${ordinalSuffix(level)}-level`;

const levelLabel = (level: number) => (level === 0 ? "Cantrip" : `Level ${level}`);

export function SpellList({ spells }: { spells: SpellRow[] }) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<string>("all");
  const [school, setSchool] = useState<string>("all");
  const [klass, setKlass] = useState<string>("all");
  const [ritualOnly, setRitualOnly] = useState(false);
  const [concentrationOnly, setConcentrationOnly] = useState(false);

  const classOptions = useMemo(() => {
    const set = new Set<string>();
    for (const s of spells) for (const c of s.classes) set.add(c);
    return Array.from(set).sort();
  }, [spells]);

  const availableLevels = useMemo(() => {
    const set = new Set<number>();
    for (const s of spells) set.add(s.level);
    return Array.from(set).sort((a, b) => a - b);
  }, [spells]);

  // Spells that pass every filter EXCEPT the level filter — used both for
  // rendering the active list and for computing per-tab counts.
  const filteredIgnoringLevel = useMemo(() => {
    const q = query.trim().toLowerCase();
    return spells.filter((s) => {
      if (q) {
        const hay = `${s.title} ${s.description ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (school !== "all" && s.school !== school) return false;
      if (klass !== "all" && !s.classes.includes(klass)) return false;
      if (ritualOnly && !s.ritual) return false;
      if (concentrationOnly && !s.concentration) return false;
      return true;
    });
  }, [spells, query, school, klass, ritualOnly, concentrationOnly]);

  const filtered = useMemo(
    () =>
      level === "all"
        ? filteredIgnoringLevel
        : filteredIgnoringLevel.filter((s) => s.level === Number(level)),
    [filteredIgnoringLevel, level]
  );

  const levelCounts = useMemo(() => {
    const counts = new Map<number, number>();
    for (const s of filteredIgnoringLevel) {
      counts.set(s.level, (counts.get(s.level) ?? 0) + 1);
    }
    return counts;
  }, [filteredIgnoringLevel]);

  const anyFilterActive =
    query !== "" ||
    level !== "all" ||
    school !== "all" ||
    klass !== "all" ||
    ritualOnly ||
    concentrationOnly;

  const resetFilters = () => {
    setQuery("");
    setLevel("all");
    setSchool("all");
    setKlass("all");
    setRitualOnly(false);
    setConcentrationOnly(false);
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Spell level"
        className="mb-4 flex flex-wrap gap-2 border-b border-slate-800 pb-3"
      >
        <LevelTab
          label="All"
          active={level === "all"}
          count={filteredIgnoringLevel.length}
          onClick={() => setLevel("all")}
        />
        {availableLevels.map((l) => (
          <LevelTab
            key={l}
            label={levelTabLabel(l)}
            active={level === String(l)}
            count={levelCounts.get(l) ?? 0}
            onClick={() => setLevel(String(l))}
          />
        ))}
      </div>

      <div className="mb-6 p-4 rounded-xl bg-slate-800/50 border border-slate-700 backdrop-blur-sm">
        <div className="flex flex-col gap-3">
          <div className="relative">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search spells by name or description..."
              className="w-full bg-slate-900/70 border border-slate-700 rounded-lg pl-10 pr-3 py-2 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/40 transition"
              aria-label="Search spells"
            />
            <svg
              aria-hidden="true"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16z"
              />
            </svg>
          </div>

          <div className="flex flex-wrap gap-3 items-center">
            <Select
              label="School"
              value={school}
              onChange={setSchool}
              options={[
                { value: "all", label: "All schools" },
                ...SCHOOLS.map((s) => ({ value: s, label: s })),
              ]}
            />
            <Select
              label="Class"
              value={klass}
              onChange={setKlass}
              options={[
                { value: "all", label: "All classes" },
                ...classOptions.map((c) => ({ value: c, label: c })),
              ]}
            />

            <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={ritualOnly}
                onChange={(e) => setRitualOnly(e.target.checked)}
                className="accent-purple-500 w-4 h-4"
              />
              Ritual
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={concentrationOnly}
                onChange={(e) => setConcentrationOnly(e.target.checked)}
                className="accent-purple-500 w-4 h-4"
              />
              Concentration
            </label>

            {anyFilterActive && (
              <button
                type="button"
                onClick={resetFilters}
                className="ml-auto text-sm text-amber-400 hover:text-amber-300 transition"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      </div>

      <p className="text-sm text-slate-400 mb-3">
        {filtered.length} {filtered.length === 1 ? "spell" : "spells"}
        {anyFilterActive && (
          <span className="text-slate-500"> of {spells.length}</span>
        )}
      </p>

      {filtered.length === 0 ? (
        <div className="text-center py-16 rounded-xl bg-slate-800/30 border border-slate-700/50">
          <p className="text-slate-400">No spells match your filters.</p>
        </div>
      ) : (
        <ul className="divide-y divide-slate-800 border border-slate-800 rounded-xl overflow-hidden bg-slate-900/30 backdrop-blur-sm">
          {filtered.map((spell) => (
            <li key={spell.slug}>
              <Link
                href={`/spells/${spell.slugAsParams}`}
                className="group flex items-center gap-4 p-4 hover:bg-slate-800/40 transition-colors"
              >
                {/* Wide layout: single horizontal line */}
                <div className="hidden lg:flex items-center gap-4 flex-1 min-w-0">
                  <h3 className="text-base font-semibold text-white group-hover:text-purple-300 transition-colors shrink-0 max-w-[16rem] truncate">
                    {spell.title}
                  </h3>
                  <span className="text-xs uppercase tracking-wide text-purple-300/80 font-semibold shrink-0 whitespace-nowrap">
                    {levelLabel(spell.level)} · {spell.school}
                  </span>
                  {spell.description && (
                    <p className="text-sm text-slate-400 truncate flex-1 min-w-0">
                      {spell.description}
                    </p>
                  )}
                  <span className="text-xs text-slate-500 shrink-0 whitespace-nowrap">
                    {spell.castingTime} · {spell.range} · {spell.duration}
                  </span>
                  {(spell.ritual || spell.concentration) && (
                    <span className="text-xs uppercase tracking-wide text-amber-300/80 font-semibold shrink-0 whitespace-nowrap">
                      {[spell.ritual && "Ritual", spell.concentration && "Concentration"]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  )}
                </div>

                {/* Narrow layout: stacked */}
                <div className="lg:hidden flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
                    <h3 className="text-lg font-semibold text-white group-hover:text-purple-300 transition-colors">
                      {spell.title}
                    </h3>
                    <span className="text-xs uppercase tracking-wide text-purple-300/80 font-semibold">
                      {levelLabel(spell.level)} · {spell.school}
                    </span>
                    {spell.ritual && (
                      <span className="text-xs uppercase tracking-wide text-amber-300/80 font-semibold">
                        Ritual
                      </span>
                    )}
                    {spell.concentration && (
                      <span className="text-xs uppercase tracking-wide text-amber-300/80 font-semibold">
                        Concentration
                      </span>
                    )}
                  </div>

                  <div className="grid md:grid-cols-[minmax(0,1fr)_auto] md:gap-x-8 gap-y-2 items-start">
                    <div className="min-w-0">
                      {spell.description && (
                        <p className="text-sm text-slate-400 mb-2 line-clamp-2">
                          {spell.description}
                        </p>
                      )}
                      {spell.classes.length > 0 && (
                        <p className="text-xs text-slate-500">
                          <span className="text-slate-600">Classes:</span>{" "}
                          {spell.classes.join(", ")}
                        </p>
                      )}
                    </div>

                    <dl className="grid grid-cols-[auto_auto] gap-x-3 gap-y-0.5 text-xs md:justify-self-end">
                      <Meta label="Cast" value={spell.castingTime} />
                      <Meta label="Range" value={spell.range} />
                      <Meta label="Duration" value={spell.duration} />
                    </dl>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="text-slate-600 group-hover:text-purple-400 group-hover:translate-x-0.5 transition-transform shrink-0"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <>
      <dt className="text-slate-600 uppercase tracking-wide font-semibold">
        {label}
      </dt>
      <dd className="text-slate-400">{value}</dd>
    </>
  );
}

function LevelTab({
  label,
  active,
  count,
  onClick,
}: {
  label: string;
  active: boolean;
  count: number;
  onClick: () => void;
}) {
  const disabled = !active && count === 0;
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      disabled={disabled}
      className={
        "px-3 py-1.5 rounded-full text-sm font-medium transition-colors border " +
        (active
          ? "bg-purple-500/20 border-purple-400/50 text-purple-200"
          : disabled
            ? "bg-slate-900/40 border-slate-800 text-slate-600 cursor-not-allowed"
            : "bg-slate-900/40 border-slate-800 text-slate-300 hover:border-purple-500/40 hover:text-purple-200")
      }
    >
      {label}
      <span
        className={
          "ml-2 inline-block min-w-[1.5rem] text-center text-xs rounded-full px-1.5 py-0.5 " +
          (active
            ? "bg-purple-400/20 text-purple-100"
            : "bg-slate-800/80 text-slate-400")
        }
      >
        {count}
      </span>
    </button>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="flex items-center gap-2 text-sm text-slate-400">
      <span className="text-slate-500">{label}:</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-slate-900/70 border border-slate-700 rounded-md px-2 py-1 text-slate-200 focus:outline-none focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/40 transition"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-slate-900">
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
