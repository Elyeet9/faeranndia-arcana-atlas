import { classes, spells, conditions, rules, magicItems } from '#site/content'

export { classes, spells, conditions, rules, magicItems }

// Filter helpers
export function filterByPublished<T extends { published: boolean }>(items: T[]): T[] {
  return items.filter(item => item.published)
}

// Spell filters
export function filterSpellsByLevel(spells: typeof import('#site/content').spells, level: number) {
  return spells.filter(spell => spell.level === level)
}

export function filterSpellsBySchool(spells: typeof import('#site/content').spells, school: string) {
  return spells.filter(spell => spell.school === school)
}

export function filterSpellsByClass(spells: typeof import('#site/content').spells, className: string) {
  return spells.filter(spell => spell.classes.includes(className))
}

export function filterSpellsByMultipleCriteria(
  spells: typeof import('#site/content').spells,
  criteria: {
    level?: number
    school?: string
    class?: string
    ritual?: boolean
    concentration?: boolean
  }
) {
  return spells.filter(spell => {
    if (criteria.level !== undefined && spell.level !== criteria.level) return false
    if (criteria.school && spell.school !== criteria.school) return false
    if (criteria.class && !spell.classes.includes(criteria.class)) return false
    if (criteria.ritual !== undefined && spell.ritual !== criteria.ritual) return false
    if (criteria.concentration !== undefined && spell.concentration !== criteria.concentration) return false
    return true
  })
}

// Magic Item filters
export function filterMagicItemsByRarity(items: typeof import('#site/content').magicItems, rarity: string) {
  return items.filter(item => item.rarity === rarity)
}

export function filterMagicItemsByAttunement(items: typeof import('#site/content').magicItems, requiresAttunement: boolean) {
  return items.filter(item => item.attunement === requiresAttunement)
}

// Rule filters
export function filterRulesByCategory(rules: typeof import('#site/content').rules, category: string) {
  return rules.filter(rule => rule.category === category)
}

// Sorting helpers
export function sortByTitle<T extends { title: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.title.localeCompare(b.title))
}

export function sortSpellsByLevel(spells: typeof import('#site/content').spells) {
  return [...spells].sort((a, b) => a.level - b.level)
}
