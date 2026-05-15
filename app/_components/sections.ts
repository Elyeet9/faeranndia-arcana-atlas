import type { IconType } from "react-icons";
import {
  GiCrossedSwords,
  GiSparkles,
  GiAura,
  GiScrollUnfurled,
  GiGems,
} from "react-icons/gi";

export type SectionKey = "classes" | "spells" | "conditions" | "rules" | "magic-items";

export type SectionConfig = {
  key: SectionKey;
  title: string;
  description: string;
  href: string;
  Icon: IconType;
  gradient: string;
  accent: string;
};

export const SECTIONS: SectionConfig[] = [
  {
    key: "classes",
    title: "Classes",
    description: "Unique character classes with custom abilities and progression",
    href: "/classes",
    Icon: GiCrossedSwords,
    gradient: "from-red-400 via-orange-400 to-red-400",
    accent: "text-orange-300",
  },
  {
    key: "spells",
    title: "Spells",
    description: "Homebrew spells for all your magical needs",
    href: "/spells",
    Icon: GiSparkles,
    gradient: "from-purple-400 via-pink-400 to-purple-400",
    accent: "text-purple-300",
  },
  {
    key: "conditions",
    title: "Conditions",
    description: "New status effects and conditions for your game",
    href: "/conditions",
    Icon: GiAura,
    gradient: "from-blue-400 via-cyan-400 to-blue-400",
    accent: "text-cyan-300",
  },
  {
    key: "rules",
    title: "Rules",
    description: "Optional and variant rules to enhance gameplay",
    href: "/rules",
    Icon: GiScrollUnfurled,
    gradient: "from-amber-300 via-yellow-300 to-amber-300",
    accent: "text-amber-300",
  },
  {
    key: "magic-items",
    title: "Magic Items",
    description: "Wondrous items, weapons, and artifacts",
    href: "/magic-items",
    Icon: GiGems,
    gradient: "from-emerald-400 via-green-400 to-emerald-400",
    accent: "text-emerald-300",
  },
];

export const sectionBy = (key: SectionKey): SectionConfig =>
  SECTIONS.find((s) => s.key === key)!;
