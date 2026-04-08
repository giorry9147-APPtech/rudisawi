import Link from "next/link";
import { contactDetails, openingHours, whatsappUrl } from "@/data/contact";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Collectie", href: "/collectie" },
  { label: "Interieuradvies", href: "/interieuradvies" },
  { label: "Projecten", href: "/projecten" },
  { label: "Over ons", href: "/over-ons" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-[var(--color-surface)]">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-10">
        <div>
          <p className="font-heading text-3xl tracking-[0.08em] text-[var(--color-text)]">RUDISA</p>
          <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)]">
            Uw specialist in meubels, raamdecoratie en complete woninginrichting.
            Bezoek onze showroom en ontdek stijlen die echt bij u passen.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-text)]">
            Navigatie
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-[var(--color-muted)]">
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-[var(--color-accent)]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-text)]">
            Contact
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-[var(--color-muted)]">
            <li>{contactDetails.companyName}</li>
            <li>{contactDetails.address}</li>
            <li>
              <a href={contactDetails.emailHref} className="transition hover:text-[var(--color-accent)]">
                {contactDetails.email}
              </a>
            </li>
            <li>
              <a href={contactDetails.phoneHref} className="transition hover:text-[var(--color-accent)]">
                {contactDetails.phone}
              </a>
            </li>
            <li>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="transition hover:text-[var(--color-accent)]">
                {contactDetails.whatsapp}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-text)]">
            Showroom
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-[var(--color-muted)]">
            {openingHours.map((item) => (
              <li key={item.day} className="flex justify-between gap-4">
                <span>{item.day}</span>
                <span>{item.hours}</span>
              </li>
            ))}
            <li className="pt-2 text-[var(--color-text)]">{contactDetails.service}</li>
          </ul>
          <div className="mt-6 flex gap-4 text-sm text-[var(--color-muted)]">
            <a href={contactDetails.website} target="_blank" rel="noreferrer" className="transition hover:text-[var(--color-accent)]" aria-label="Website van RUDISA">
              Website
            </a>
            <a href={contactDetails.emailHref} className="transition hover:text-[var(--color-accent)]" aria-label="E-mail naar RUDISA">
              E-mail
            </a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="transition hover:text-[var(--color-accent)]" aria-label="WhatsApp naar RUDISA">
              WhatsApp
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-black/5 px-4 py-5 text-center text-xs text-[var(--color-muted)] sm:px-6 lg:px-10">
        © {new Date().getFullYear()} RUDISA Woning Inrichting. Alle rechten voorbehouden.
      </div>
    </footer>
  );
}
