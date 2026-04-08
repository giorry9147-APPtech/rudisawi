import PageHero from "@/components/PageHero";
import { contactDetails, openingHours, whatsappUrl } from "@/data/contact";

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Neem contact op"
        tagline="Bezoek onze showroom in Paramaribo of stuur ons direct een bericht."
      />
      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-10">

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <article className="rounded-3xl border border-black/5 bg-[var(--color-surface)] p-7 shadow-[0_12px_30px_rgba(37,33,30,0.08)]">
          <h2 className="font-heading text-3xl text-[var(--color-text)]">Gegevens</h2>
          <ul className="mt-5 space-y-3 text-sm text-[var(--color-muted)] sm:text-base">
            <li>{contactDetails.companyName}</li>
            <li>{contactDetails.address}</li>
            <li>
              <a href={contactDetails.website} target="_blank" rel="noreferrer" className="transition hover:text-[var(--color-accent)]">
                {contactDetails.websiteLabel}
              </a>
            </li>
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
                WhatsApp: {contactDetails.whatsapp}
              </a>
            </li>
            <li>{contactDetails.service}</li>
          </ul>

          <div className="mt-8 border-t border-black/5 pt-6">
            <h3 className="font-heading text-2xl text-[var(--color-text)]">Openingstijden</h3>
            <ul className="mt-4 space-y-3 text-sm text-[var(--color-muted)] sm:text-base">
              {openingHours.map((item) => (
                <li key={item.day} className="flex justify-between gap-4 border-b border-black/5 pb-2 last:border-b-0 last:pb-0">
                  <span>{item.day}</span>
                  <span>{item.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <article className="rounded-3xl border border-black/5 bg-white p-7 shadow-[0_12px_30px_rgba(37,33,30,0.08)]">
          <h2 className="font-heading text-3xl text-[var(--color-text)]">Direct contact</h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
            Wilt u snel schakelen over meubels, interieuradvies of een bezoek aan de showroom? Kies hieronder de manier die voor u het handigst is.
          </p>
          <div className="mt-6 grid gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#25D366] px-6 text-sm font-semibold text-white transition hover:bg-[#1fb85a]"
            >
              Stuur een WhatsApp-bericht
            </a>
            <a
              href={contactDetails.phoneHref}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-black/10 bg-[var(--color-surface)] px-6 text-sm font-semibold text-[var(--color-text)] transition hover:border-[var(--color-accent)]"
            >
              Bel ons op {contactDetails.phone}
            </a>
            <a
              href={contactDetails.emailHref}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-black/10 bg-[var(--color-surface)] px-6 text-sm font-semibold text-[var(--color-text)] transition hover:border-[var(--color-accent)]"
            >
              Mail naar {contactDetails.email}
            </a>
            <a
              href={contactDetails.website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-black/10 bg-[var(--color-surface)] px-6 text-sm font-semibold text-[var(--color-text)] transition hover:border-[var(--color-accent)]"
            >
              Bezoek {contactDetails.websiteLabel}
            </a>
          </div>
        </article>
      </div>
    </section>
    </>
  );
}
