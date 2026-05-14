import { defineConfig, defineCollection, s } from 'velite'
import rehypePrettyCode from 'rehype-pretty-code'
import rehypeSlug from 'rehype-slug'

const computedFields = <T extends { slug: string }>(data: T) => ({
  ...data,
  slugAsParams: data.slug.split('/').slice(1).join('/'),
})

const classes = defineCollection({
  name: 'Class',
  pattern: 'classes/**/*.mdx',
  schema: s
    .object({
      slug: s.path(),
      title: s.string().max(99),
      description: s.string().max(999).optional(),
      published: s.boolean().default(true),
      hitDice: s.string(), // e.g., "1d8"
      primaryAbility: s.string(), // e.g., "Strength and Constitution"
      savingThrows: s.array(s.string()), // e.g., ["Strength", "Constitution"]
      armorProficiencies: s.array(s.string()).optional(),
      weaponProficiencies: s.array(s.string()).optional(),
      toolProficiencies: s.array(s.string()).optional(),
      skillChoices: s.object({
        choose: s.number(),
        from: s.array(s.string())
      }).optional(),
      body: s.mdx(),
    })
    .transform(computedFields),
})

const spells = defineCollection({
  name: 'Spell',
  pattern: 'spells/**/*.mdx',
  schema: s
    .object({
      slug: s.path(),
      title: s.string().max(99),
      description: s.string().max(999).optional(),
      published: s.boolean().default(true),
      level: s.number().min(0).max(9), // 0 = cantrip
      school: s.enum([
        'Abjuration',
        'Conjuration',
        'Divination',
        'Enchantment',
        'Evocation',
        'Illusion',
        'Necromancy',
        'Transmutation',
      ]),
      castingTime: s.string(), // e.g., "1 action", "1 bonus action"
      range: s.string(), // e.g., "60 feet", "Self"
      components: s.object({
        verbal: s.boolean().default(false),
        somatic: s.boolean().default(false),
        material: s.string().optional(), // if material, what materials?
      }),
      duration: s.string(), // e.g., "Instantaneous", "Concentration, up to 1 minute"
      ritual: s.boolean().default(false),
      concentration: s.boolean().default(false),
      classes: s.array(s.string()), // e.g., ["Wizard", "Sorcerer"]
      body: s.mdx(),
    })
    .transform(computedFields),
})

const conditions = defineCollection({
  name: 'Condition',
  pattern: 'conditions/**/*.mdx',
  schema: s
    .object({
      slug: s.path(),
      title: s.string().max(99),
      description: s.string().max(999).optional(),
      published: s.boolean().default(true),
      summary: s.string().max(200).optional(), // short summary for quick reference
      body: s.mdx(),
    })
    .transform(computedFields),
})

const rules = defineCollection({
  name: 'Rule',
  pattern: 'rules/**/*.mdx',
  schema: s
    .object({
      slug: s.path(),
      title: s.string().max(99),
      description: s.string().max(999).optional(),
      published: s.boolean().default(true),
      category: s.string().optional(), // e.g., "Combat", "Magic", "Exploration"
      optional: s.boolean().default(true), // most homebrew rules are optional
      body: s.mdx(),
    })
    .transform(computedFields),
})

const magicItems = defineCollection({
  name: 'MagicItem',
  pattern: 'magic-items/**/*.mdx',
  schema: s
    .object({
      slug: s.path(),
      title: s.string().max(99),
      description: s.string().max(999).optional(),
      published: s.boolean().default(true),
      rarity: s.enum([
        'Common',
        'Uncommon',
        'Rare',
        'Very Rare',
        'Legendary',
        'Artifact',
      ]),
      type: s.string(), // e.g., "Weapon (longsword)", "Wondrous item"
      attunement: s.boolean().default(false),
      attunementRequirements: s.string().optional(), // e.g., "by a spellcaster"
      body: s.mdx(),
    })
    .transform(computedFields),
})

export default defineConfig({
  root: 'content',
  output: {
    data: '.velite',
    assets: 'public/static',
    base: '/static/',
    name: '[name]-[hash:6].[ext]',
    clean: true,
  },
  collections: { classes, spells, conditions, rules, magicItems },
  mdx: {
    rehypePlugins: [
      rehypeSlug,
      [rehypePrettyCode, { theme: 'github-dark' }],
    ],
  },
})
