"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { LuArrowRight, LuSearch } from "react-icons/lu";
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
  | "components"
  | "classes"
>;

type ComponentKey = "v" | "s" | "m";
const COMPONENT_KEYS: ComponentKey[] = ["v", "s", "m"];
const COMPONENT_LABEL: Record<ComponentKey, string> = {
  v: "Verbal",
  s: "Somatic",
  m: "Material",
};
const COMPONENT_SHORT: Record<ComponentKey, string> = { v: "V", s: "S", m: "M" };

const hasComponent = (
  comps: SpellRow["components"],
  key: ComponentKey
): boolean => {
  if (key === "v") return comps.verbal;
  if (key === "s") return comps.somatic;
  return Boolean(comps.material && comps.material.trim() !== "");
};

const parseComponents = (raw: string): ComponentKey[] => {
  const out = new Set<ComponentKey>();
  for (const tok of raw.split(",")) {
    const t = tok.trim().toLowerCase();
    if (t === "v" || t === "s" || t === "m") out.add(t);
  }
  // Preserve a stable canonical order regardless of how the URL is typed.
  return COMPONENT_KEYS.filter((k) => out.has(k));
};

// Per-level background tints — a two-stop gradient from cool indigo (low magic,
// studious cantrips) to warm amber (high magic, mighty 9th-level workings). The
// warm endpoint matches --color-primary so the shift feels native to the theme.
// All / Cantrip share the starting (coolest) tint.
const LEVEL_TINT: Record<string, string> = {
  all: "oklch(14% 0.06 270)",
  "0":  "oklch(14% 0.06 270)",
  "1":  "oklch(15% 0.07 250)",
  "2":  "oklch(16% 0.07 225)",
  "3":  "oklch(16% 0.07 195)",
  "4":  "oklch(17% 0.08 165)",
  "5":  "oklch(17% 0.08 140)",
  "6":  "oklch(18% 0.09 120)",
  "7":  "oklch(19% 0.10 100)",
  "8":  "oklch(20% 0.11 88)",
  "9":  "oklch(22% 0.13 78)",
};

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

type CastCategory = "action" | "bonus" | "reaction" | "other";

// Order matters: "bonus action" and "reaction" must be matched before "action",
// since "1 bonus action" and "1 reaction, …" both contain the word "action"
// or share characters that would false-positive a naive check.
const castCategory = (castingTime: string): CastCategory => {
  const t = castingTime.toLowerCase();
  if (t.includes("bonus action")) return "bonus";
  if (t.includes("reaction")) return "reaction";
  if (t.includes("action")) return "action";
  return "other";
};

const CAST_OPTIONS: { value: "all" | CastCategory; label: string }[] = [
  { value: "all", label: "Any casting time" },
  { value: "action", label: "Action" },
  { value: "bonus", label: "Bonus action" },
  { value: "reaction", label: "Reaction" },
  { value: "other", label: "Other (minutes / hours / etc.)" },
];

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
  level === 0 ? "Cantrip" : `${level}${ordinalSuffix(level)}`;

const levelLabel = (level: number) => (level === 0 ? "Cantrip" : `Level ${level}`);

export function SpellList({ spells }: { spells: SpellRow[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // URL is the source of truth so back-navigation restores filters automatically.
  const query = searchParams.get("q") ?? "";
  const level = searchParams.get("level") ?? "all";
  const school = searchParams.get("school") ?? "all";
  const klass = searchParams.get("class") ?? "all";
  const cast = searchParams.get("cast") ?? "all";
  const components = useMemo(
    () => parseComponents(searchParams.get("comp") ?? ""),
    [searchParams]
  );
  const ritualOnly = searchParams.get("ritual") === "1";
  const concentrationOnly = searchParams.get("concentration") === "1";

  const updateParams = useCallback(
    (updates: Record<string, string | boolean | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        const isDefault =
          value === null ||
          value === "" ||
          value === "all" ||
          value === false;
        if (isDefault) params.delete(key);
        else params.set(key, value === true ? "1" : String(value));
      }
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  const setQuery = (v: string) => updateParams({ q: v });
  const setLevel = (v: string) => updateParams({ level: v });
  const setSchool = (v: string) => updateParams({ school: v });
  const setKlass = (v: string) => updateParams({ class: v });
  const setCast = (v: string) => updateParams({ cast: v });
  const toggleComponent = (key: ComponentKey) => {
    const set = new Set(components);
    if (set.has(key)) set.delete(key);
    else set.add(key);
    const next = COMPONENT_KEYS.filter((k) => set.has(k)).join(",");
    updateParams({ comp: next });
  };
  const setRitualOnly = (v: boolean) => updateParams({ ritual: v });
  const setConcentrationOnly = (v: boolean) => updateParams({ concentration: v });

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

  const filteredIgnoringLevel = useMemo(() => {
    const q = query.trim().toLowerCase();
    return spells.filter((s) => {
      if (q) {
        const hay = `${s.title} ${s.description ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (school !== "all" && s.school !== school) return false;
      if (klass !== "all" && !s.classes.includes(klass)) return false;
      if (cast !== "all" && castCategory(s.castingTime) !== cast) return false;
      // Multi-select: spell must include EVERY selected component.
      if (components.length > 0) {
        for (const k of components) {
          if (!hasComponent(s.components, k)) return false;
        }
      }
      if (ritualOnly && !s.ritual) return false;
      if (concentrationOnly && !s.concentration) return false;
      return true;
    });
  }, [
    spells,
    query,
    school,
    klass,
    cast,
    components,
    ritualOnly,
    concentrationOnly,
  ]);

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
    cast !== "all" ||
    components.length > 0 ||
    ritualOnly ||
    concentrationOnly;

  const resetFilters = () => {
    updateParams({
      q: "",
      level: "all",
      school: "all",
      class: "all",
      cast: "all",
      comp: "",
      ritual: false,
      concentration: false,
    });
  };

  const tint = LEVEL_TINT[level] ?? LEVEL_TINT.all;

  // Drive the page background from the selected level. Writing to body's inline
  // background-color overrides the default base-300 while the gradient overlays
  // from .bg-arcana keep rendering on top. CSS handles the transition.
  useEffect(() => {
    document.body.style.backgroundColor = tint;
    return () => {
      document.body.style.backgroundColor = "";
    };
  }, [tint]);

  return (
    <div>
      {/* Level tabs */}
      <div role="tablist" aria-label="Spell level" className="tabs tabs-box bg-base-200/60 mb-5 flex-wrap">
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

      {/* Filters card */}
      <div className="card bg-base-200/60 border border-base-content/10 mb-6">
        <div className="card-body p-4 md:p-5 gap-3">
          <label className="input input-bordered flex items-center gap-2 w-full">
            <LuSearch aria-hidden="true" className="size-4 opacity-60" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search spells by name or description..."
              className="grow"
              aria-label="Search spells"
            />
          </label>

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
            <Select
              label="Cast"
              value={cast}
              onChange={setCast}
              options={CAST_OPTIONS}
            />

            <div className="flex items-center gap-2">
              <span className="text-sm text-base-content/60">Components:</span>
              <div className="join" role="group" aria-label="Spell components">
                {COMPONENT_KEYS.map((k) => {
                  const active = components.includes(k);
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => toggleComponent(k)}
                      aria-pressed={active}
                      aria-label={COMPONENT_LABEL[k]}
                      title={COMPONENT_LABEL[k]}
                      className={`btn btn-sm join-item ${active ? "btn-primary" : "btn-outline"}`}
                    >
                      {COMPONENT_SHORT[k]}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="label cursor-pointer gap-2 py-0">
              <input
                type="checkbox"
                checked={ritualOnly}
                onChange={(e) => setRitualOnly(e.target.checked)}
                className="checkbox checkbox-sm checkbox-primary"
              />
              <span className="label-text">Ritual</span>
            </label>
            <label className="label cursor-pointer gap-2 py-0">
              <input
                type="checkbox"
                checked={concentrationOnly}
                onChange={(e) => setConcentrationOnly(e.target.checked)}
                className="checkbox checkbox-sm checkbox-primary"
              />
              <span className="label-text">Concentration</span>
            </label>

            {anyFilterActive && (
              <button
                type="button"
                onClick={resetFilters}
                className="btn btn-ghost btn-sm ml-auto text-primary"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      </div>

      <p className="text-sm text-base-content/60 mb-3">
        Showing <span className="font-semibold text-base-content">{filtered.length}</span>{" "}
        {filtered.length === 1 ? "spell" : "spells"}
        {anyFilterActive && (
          <span className="text-base-content/40"> of {spells.length}</span>
        )}
      </p>

      {filtered.length === 0 ? (
        <div className="card bg-base-200/40 border border-dashed border-base-content/15">
          <div className="card-body items-center text-center">
            <p className="text-base-content/60">No spells match your filters.</p>
            {anyFilterActive && (
              <button onClick={resetFilters} className="btn btn-sm btn-primary mt-2">
                Reset filters
              </button>
            )}
          </div>
        </div>
      ) : (
        <ul className="rounded-box border border-base-content/10 overflow-hidden bg-base-200/40 backdrop-blur-sm divide-y divide-base-content/5">
          {filtered.map((spell) => (
            <li key={spell.slug}>
              <Link
                href={`/spells/${spell.slugAsParams}`}
                className="group flex items-center gap-4 p-4 hover:bg-base-200 transition-colors"
              >
                {/* Wide layout: single horizontal line */}
                <div className="hidden lg:flex items-center gap-4 flex-1 min-w-0">
                  <h3 className="text-base font-semibold text-base-content group-hover:text-primary transition-colors shrink-0 max-w-[16rem] truncate">
                    {spell.title}
                  </h3>
                  <span className="badge badge-soft badge-secondary badge-sm shrink-0 whitespace-nowrap">
                    {levelLabel(spell.level)}
                  </span>
                  <span className="badge badge-outline badge-sm shrink-0 whitespace-nowrap">
                    {spell.school}
                  </span>
                  {spell.description && (
                    <p className="text-sm text-base-content/60 truncate flex-1 min-w-0">
                      {spell.description}
                    </p>
                  )}
                  <span className="text-xs text-base-content/50 shrink-0 whitespace-nowrap">
                    {spell.castingTime} · {spell.range} · {spell.duration}
                  </span>
                  {(spell.ritual || spell.concentration) && (
                    <div className="flex gap-1 shrink-0">
                      {spell.ritual && (
                        <span className="badge badge-soft badge-warning badge-xs">R</span>
                      )}
                      {spell.concentration && (
                        <span className="badge badge-soft badge-warning badge-xs">C</span>
                      )}
                    </div>
                  )}
                </div>

                {/* Narrow layout: stacked */}
                <div className="lg:hidden flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-base-content group-hover:text-primary transition-colors">
                      {spell.title}
                    </h3>
                    <span className="badge badge-soft badge-secondary badge-sm">
                      {levelLabel(spell.level)}
                    </span>
                    <span className="badge badge-outline badge-sm">{spell.school}</span>
                    {spell.ritual && (
                      <span className="badge badge-soft badge-warning badge-sm">Ritual</span>
                    )}
                    {spell.concentration && (
                      <span className="badge badge-soft badge-warning badge-sm">
                        Concentration
                      </span>
                    )}
                  </div>

                  <div className="grid md:grid-cols-[minmax(0,1fr)_auto] md:gap-x-8 gap-y-2 items-start">
                    <div className="min-w-0">
                      {spell.description && (
                        <p className="text-sm text-base-content/60 mb-2 line-clamp-2">
                          {spell.description}
                        </p>
                      )}
                      {spell.classes.length > 0 && (
                        <p className="text-xs text-base-content/50">
                          <span className="text-base-content/40">Classes:</span>{" "}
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

                <LuArrowRight
                  aria-hidden="true"
                  className="size-4 text-base-content/30 group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0"
                />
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
      <dt className="text-base-content/40 uppercase tracking-wide font-semibold">{label}</dt>
      <dd className="text-base-content/70">{value}</dd>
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
      className={`tab gap-2 ${active ? "tab-active" : ""}`}
    >
      <span>{label}</span>
      <span
        className={`badge badge-sm ${active ? "badge-primary" : "badge-ghost"}`}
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
    <label className="form-control">
      <div className="flex items-center gap-2">
        <span className="text-sm text-base-content/60">{label}:</span>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="select select-bordered select-sm"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
    </label>
  );
}
