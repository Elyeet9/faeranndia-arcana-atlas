"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { GiSpellBook } from "react-icons/gi";
import { LuMenu, LuX } from "react-icons/lu";
import { SECTIONS } from "./sections";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="navbar bg-base-200/80 backdrop-blur-md border-b border-base-content/10 sticky top-0 z-40">
      <div className="container mx-auto px-4 relative flex items-center w-full">
        <div className="flex-1 min-w-0">
          <Link
            href="/"
            className="btn btn-ghost px-2 gap-2 font-display text-lg lg:text-xl normal-case whitespace-nowrap"
          >
            <GiSpellBook aria-hidden="true" className="size-6 text-primary" />
            <span className="hidden lg:inline">Faeranndia Arcana Atlas</span>
            <span className="hidden sm:inline lg:hidden">Arcana Atlas</span>
            <span className="sm:hidden">Atlas</span>
          </Link>
        </div>

        {/* Desktop nav */}
        <ul className="menu menu-horizontal px-1 gap-1 hidden md:flex">
          {SECTIONS.map((s) => (
            <li key={s.key}>
              <Link href={s.href} className="rounded-field">
                <s.Icon aria-hidden="true" className="size-4" />
                {s.title}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <div className="md:hidden">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="btn btn-ghost btn-square"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? (
              <LuX className="size-5" aria-hidden="true" />
            ) : (
              <LuMenu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {open && (
          <ul
            id="mobile-menu"
            className="md:hidden menu menu-sm absolute right-4 top-full mt-2 w-56 bg-base-200 rounded-box p-2 shadow-lg border border-base-content/10 z-50"
          >
            {SECTIONS.map((s) => (
              <li key={s.key}>
                <Link href={s.href}>
                  <s.Icon aria-hidden="true" className="size-4" />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
