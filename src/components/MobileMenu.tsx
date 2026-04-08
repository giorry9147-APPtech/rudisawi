"use client";

import Link from "next/link";
import { useState } from "react";

type NavItem = {
  label: string;
  href: string;
};

type MobileMenuProps = {
  navItems: NavItem[];
};

export default function MobileMenu({ navItems }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-[var(--color-text)] transition hover:bg-[var(--color-soft)]"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((current) => !current)}
      >
        Menu
      </button>

      <div
        id="mobile-navigation"
        className={`absolute left-4 right-4 top-[74px] origin-top rounded-2xl border border-black/5 bg-[var(--color-surface)] p-4 shadow-[0_18px_40px_rgba(37,33,30,0.16)] transition-all duration-300 ${
          isOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="Mobiele navigatie" className="space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-xl px-4 py-3 text-sm font-medium text-[var(--color-text)] transition hover:bg-[var(--color-soft)]"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-3 block rounded-xl bg-[var(--color-accent)] px-4 py-3 text-center text-sm font-semibold text-[var(--color-surface)] transition hover:bg-[color:var(--color-accent-dark)]"
            onClick={() => setIsOpen(false)}
          >
            Plan adviesgesprek
          </Link>
        </nav>
      </div>
    </div>
  );
}
