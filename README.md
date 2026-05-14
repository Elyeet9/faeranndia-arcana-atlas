# Faeranndia Arcana Atlas

A Next.js web application for publishing D&D homebrew content including classes, spells, conditions, optional rules, and magic items. Built with Velite for content management and MDX for rich content authoring.

## Features

- 📚 **Content Collections**: Organized content for classes, spells, conditions, rules, and magic items
- 🎨 **MDX Support**: Write content in Markdown with React components
- 🔍 **Filtering & Sorting**: Powerful utilities to filter and sort content
- ⚡ **Type-Safe**: Full TypeScript support with auto-generated types from content
- 🎯 **Schema Validation**: Zod schemas ensure content consistency

## Getting Started

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your application.

### Build Content

The content is automatically built when running `npm run dev` or `npm run build`, but you can also manually build it:

```bash
npm run velite
```

## Content Structure

All content lives in the `content/` directory, organized by type:

```
content/
├── classes/         # Custom character classes
├── spells/          # Homebrew spells
├── conditions/      # Custom conditions
├── rules/           # Optional rules
└── magic-items/     # Magical items
```

### Adding Content

#### Classes

Create a new `.mdx` file in `content/classes/`:

```mdx
---
title: Your Class Name
description: A brief description
published: true
hitDice: 1d8
primaryAbility: Dexterity
savingThrows:
  - Dexterity
  - Intelligence
armorProficiencies:
  - Light armor
weaponProficiencies:
  - Simple weapons
skillChoices:
  choose: 3
  from:
    - Acrobatics
    - Stealth
---

# Your Class Name

Your class description and features here...
```

#### Spells

Create a new `.mdx` file in `content/spells/`:

```mdx
---
title: Spell Name
description: Short description
published: true
level: 3
school: Evocation
castingTime: 1 action
range: 60 feet
components:
  verbal: true
  somatic: true
  material: a pinch of sulfur
duration: Instantaneous
ritual: false
concentration: false
classes:
  - Wizard
  - Sorcerer
---

Your spell description here...
```

#### Magic Items

Create a new `.mdx` file in `content/magic-items/`:

```mdx
---
title: Item Name
description: Brief description
published: true
rarity: Rare
type: Wondrous item
attunement: true
attunementRequirements: by a spellcaster
---

Item description and properties...
```

#### Conditions

Create a new `.mdx` file in `content/conditions/`:

```mdx
---
title: Condition Name
description: Brief description
published: true
summary: Quick reference summary
---

Detailed condition effects...
```

#### Rules

Create a new `.mdx` file in `content/rules/`:

```mdx
---
title: Rule Name
description: Brief description
published: true
category: Combat
optional: true
---

Rule details...
```

## Using Content in Your App

Import and use the content with full type safety:

```tsx
import { spells, classes, magicItems } from '#site/content'
import { 
  filterSpellsByLevel, 
  filterSpellsByClass,
  sortByTitle 
} from '@/lib/content'

// Get all published spells
const publishedSpells = spells.filter(s => s.published)

// Filter level 3 wizard spells
const wizardSpells = filterSpellsByMultipleCriteria(spells, {
  level: 3,
  class: 'Wizard'
})

// Sort alphabetically
const sortedClasses = sortByTitle(classes)
```

## Available Filters

The `lib/content.ts` file provides helper functions for filtering:

- `filterByPublished<T>(items)` - Filter published items
- `filterSpellsByLevel(spells, level)` - Filter spells by level
- `filterSpellsBySchool(spells, school)` - Filter by magic school
- `filterSpellsByClass(spells, className)` - Filter by class
- `filterSpellsByMultipleCriteria(spells, criteria)` - Complex filtering
- `filterMagicItemsByRarity(items, rarity)` - Filter by rarity
- `filterMagicItemsByAttunement(items, requiresAttunement)` - Filter by attunement
- `filterRulesByCategory(rules, category)` - Filter rules by category
- `sortByTitle<T>(items)` - Sort alphabetically
- `sortSpellsByLevel(spells)` - Sort spells by level

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Content**: Velite for content management
- **Styling**: Tailwind CSS 4
- **Type Safety**: TypeScript + Zod
- **Code Highlighting**: Shiki with rehype-pretty-code

## Configuration

- `velite.config.ts` - Content collections and MDX configuration
- `next.config.ts` - Next.js configuration with Velite integration
- `tsconfig.json` - TypeScript paths for content imports

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Velite Documentation](https://velite.js.org)
- [MDX Documentation](https://mdxjs.com)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
