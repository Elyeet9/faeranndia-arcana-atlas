import Link from "next/link";
import { Children, cloneElement, isValidElement, type ReactNode } from "react";
import { conditions, rules } from "#site/content";

export type CrossRef = { term: string; href: string };

type Exclude = { type: "condition" | "rule"; slug: string };

/**
 * Manual aliases — phrases that aren't a literal entry title but should still
 * link to one (e.g. "primal damage" → the Primal Energy rule). Add new aliases
 * here as the compendium grows; case is ignored, longest-first matching wins.
 */
const MANUAL_ALIASES: CrossRef[] = [
  { term: "Primal Damage", href: "/rules/primal-energy" },
];

/**
 * Build the cross-reference list (conditions + rules) used to auto-link mentions
 * inside MDX content. Pass `exclude` to skip the current entry so a page never
 * links to itself.
 */
export function getCrossRefs(exclude?: Exclude): CrossRef[] {
  const refs: CrossRef[] = [];
  const excludedHref =
    exclude?.type === "condition"
      ? `/conditions/${exclude.slug}`
      : exclude?.type === "rule"
        ? `/rules/${exclude.slug}`
        : null;

  for (const c of conditions) {
    if (!c.published) continue;
    if (exclude?.type === "condition" && exclude.slug === c.slugAsParams) continue;
    refs.push({ term: c.title, href: `/conditions/${c.slugAsParams}` });
  }
  for (const r of rules) {
    if (!r.published) continue;
    if (exclude?.type === "rule" && exclude.slug === r.slugAsParams) continue;
    refs.push({ term: r.title, href: `/rules/${r.slugAsParams}` });
  }
  for (const alias of MANUAL_ALIASES) {
    if (excludedHref && alias.href === excludedHref) continue;
    refs.push(alias);
  }
  // Longest first so multi-word terms (e.g. "Mana Burn") match before a shorter
  // term that would otherwise greedily eat part of the phrase.
  refs.sort((a, b) => b.term.length - a.term.length);
  return refs;
}

// Tags whose text we deliberately do NOT linkify — avoid double-linking,
// rewriting code samples, or disturbing heading styles.
const SKIP_TAGS = new Set(["a", "code", "pre"]);

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function compile(refs: CrossRef[]): { regex: RegExp; map: Map<string, string> } | null {
  if (refs.length === 0) return null;
  const alternatives = refs.map((r) => escapeRegex(r.term)).join("|");
  const regex = new RegExp(`\\b(?:${alternatives})\\b`, "gi");
  const map = new Map<string, string>();
  for (const r of refs) map.set(r.term.toLowerCase(), r.href);
  return { regex, map };
}

/**
 * Walk a rendered MDX node tree and turn any plain-text mention of a known
 * condition or rule into a Next.js <Link>. Recurses into children of HTML
 * elements, skipping anchors/code where transformation would be wrong.
 */
export function linkifyMdx(node: ReactNode, refs: CrossRef[]): ReactNode {
  const compiled = compile(refs);
  if (!compiled) return node;
  return walk(node, compiled.regex, compiled.map);
}

function walk(
  node: ReactNode,
  regex: RegExp,
  map: Map<string, string>
): ReactNode {
  if (typeof node === "string") return replaceText(node, regex, map);
  if (typeof node === "number" || typeof node === "boolean" || node == null) {
    return node;
  }
  if (Array.isArray(node)) {
    return node.map((child, i) => {
      const out = walk(child, regex, map);
      return isValidElement(out) && out.key == null
        ? cloneElement(out, { key: i })
        : out;
    });
  }
  if (isValidElement(node)) {
    const tag = typeof node.type === "string" ? node.type : "";
    if (SKIP_TAGS.has(tag)) return node;
    const { children } = node.props as { children?: ReactNode };
    if (children === undefined) return node;
    const next = walk(children, regex, map);
    return cloneElement(node, undefined, ...Children.toArray(next));
  }
  return node;
}

function replaceText(
  text: string,
  regex: RegExp,
  map: Map<string, string>
): ReactNode {
  regex.lastIndex = 0;
  const parts: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  let found = false;
  while ((match = regex.exec(text)) !== null) {
    found = true;
    if (match.index > last) parts.push(text.slice(last, match.index));
    const matched = match[0];
    const href = map.get(matched.toLowerCase()) ?? "#";
    parts.push(
      <Link
        key={`${match.index}-${matched}`}
        href={href}
        className="text-primary/90 underline decoration-primary/30 hover:decoration-primary underline-offset-2 transition-colors"
      >
        {matched}
      </Link>
    );
    last = regex.lastIndex;
    // Guard against zero-width matches (shouldn't happen but be safe)
    if (regex.lastIndex === match.index) regex.lastIndex++;
  }
  if (!found) return text;
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
