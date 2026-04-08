import Image from "next/image";
import Link from "next/link";
import MobileMenu from "./MobileMenu";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Collectie", href: "/collectie" },
  { label: "Interieuradvies", href: "/interieuradvies" },
  { label: "Projecten", href: "/projecten" },
  { label: "Over ons", href: "/over-ons" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-[color:rgb(249_245_239/0.9)] backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-10">
        <Link href="/" className="flex items-center gap-3 text-[var(--color-text)]">
          <span className="relative h-12 w-12 overflow-hidden rounded-full border border-black/5 bg-white shadow-sm">
            <Image
              src="/images/logo.jpeg"
              alt="RUDISA logo"
              fill
              className="object-contain p-1"
              sizes="48px"
            />
          </span>
          <span>
            <span className="block font-heading text-2xl tracking-[0.08em] sm:text-3xl">
              RUDISA
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)] sm:text-xs">
              Woninginrichting
            </span>
          </span>
        </Link>

        <nav aria-label="Hoofdnavigatie" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--color-text)] transition-colors duration-300 hover:text-[var(--color-accent)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[var(--color-surface)] transition hover:bg-[color:var(--color-accent-dark)]"
          >
            Plan adviesgesprek
          </Link>
        </div>

        <MobileMenu navItems={navItems} />
      </div>
    </header>
  );
}
