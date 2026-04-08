import CTASection from "@/components/CTASection";
import PageHero from "@/components/PageHero";
import { contactDetails } from "@/data/contact";

export default function OverOnsPage() {
  return (
    <>
      <PageHero
        eyebrow="Over ons"
        title="Rudisa Woninginrichting N.V."
        tagline="Passie naar perfectie en tevredenheid."
      />

      {/* Verhaal */}
      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
            Ons verhaal
          </p>
          <h2 className="mt-3 font-heading text-3xl leading-tight text-[var(--color-text)] sm:text-4xl">
            Opgericht in 1997, uitgegroeid tot een volwaardig bedrijf
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-[var(--color-muted)]">
            <p>
              Rudisa Woninginrichting is in 1997 opgericht en inmiddels uitgegroeid
              tot een volwaardig bedrijf in complete woning- en kantoorinrichting.
              U vindt bij Rudisa Woninginrichting een brede collectie moderne en
              designmeubelen in de ruimste zin van het woord.
            </p>
            <p>
              Onze visie is goede producten aanbieden voor zoveel mogelijk mensen
              en bedrijven. Ons bedrijfsconcept sluit aan bij de volgende visie:
              het aanbieden van een breed assortiment functionele en goed
              vormgegeven woon- en kantoorartikelen tegen betaalbare prijzen, die
              voor zoveel mogelijk mensen betaalbaar zijn. Ook witgoed is in ons
              warenhuis verkrijgbaar. Onze service is dan ook meer dan een goede
              dienst na verkoop.
            </p>
            <p>
              We bieden ideeën voor elke kamer in huis. Iedereen komt aan zijn
              trekken. Alles is met elkaar te combineren, dus ongeacht uw
              stijlvoorkeur kunt u kiezen uit producten die u dagelijks nodig heeft.
              Daar zetten onze designers en productontwikkelaars zich voor in. We
              rusten niet voordat iets weer net iets beter, eenvoudiger,
              efficiënter en uiteraard goedkoper kan.
            </p>
          </div>
        </div>
      </section>

      {/* Pijlers */}
      <section className="bg-[var(--color-surface)] py-12">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid gap-6 md:grid-cols-3">
            <article className="rounded-2xl border border-black/5 bg-white p-6 shadow-[0_8px_22px_rgba(37,33,30,0.06)]">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-soft)] text-lg text-[var(--color-accent)]">
                ✦
              </span>
              <h3 className="mt-4 font-heading text-2xl text-[var(--color-text)]">Breed assortiment</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                Van moderne designmeubels tot witgoed — alles voor woning en kantoor
                onder één dak.
              </p>
            </article>
            <article className="rounded-2xl border border-black/5 bg-white p-6 shadow-[0_8px_22px_rgba(37,33,30,0.06)]">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-soft)] text-lg text-[var(--color-accent)]">
                ◆
              </span>
              <h3 className="mt-4 font-heading text-2xl text-[var(--color-text)]">Betaalbare kwaliteit</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                Wij geloven dat goed design en functionele inrichting voor iedereen
                bereikbaar moet zijn.
              </p>
            </article>
            <article className="rounded-2xl border border-black/5 bg-white p-6 shadow-[0_8px_22px_rgba(37,33,30,0.06)]">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-soft)] text-lg text-[var(--color-accent)]">
                ▣
              </span>
              <h3 className="mt-4 font-heading text-2xl text-[var(--color-text)]">Service voorop</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                Onze service stopt niet bij de aankoop. Wij staan voor u klaar vóór
                én na de levering.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Gegevens */}
      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
              Bedrijfsgegevens
            </p>
            <h2 className="mt-3 font-heading text-3xl leading-tight text-[var(--color-text)] sm:text-4xl">
              {contactDetails.companyName}
            </h2>
            <dl className="mt-6 space-y-3 text-sm text-[var(--color-muted)] sm:text-base">
              <div className="flex gap-3">
                <dt className="w-20 shrink-0 font-semibold text-[var(--color-text)]">Adres</dt>
                <dd>P.O. Box 1648 · {contactDetails.address}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-20 shrink-0 font-semibold text-[var(--color-text)]">Telefoon</dt>
                <dd>
                  <a href={contactDetails.phoneHref} className="transition hover:text-[var(--color-accent)]">
                    {contactDetails.phone}
                  </a>
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-20 shrink-0 font-semibold text-[var(--color-text)]">Fax</dt>
                <dd>(+597) 424548</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-20 shrink-0 font-semibold text-[var(--color-text)]">Website</dt>
                <dd>
                  <a href={contactDetails.website} target="_blank" rel="noreferrer" className="transition hover:text-[var(--color-accent)]">
                    {contactDetails.websiteLabel}
                  </a>
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-20 shrink-0 font-semibold text-[var(--color-text)]">E-mail</dt>
                <dd>
                  <a href={contactDetails.emailHref} className="transition hover:text-[var(--color-accent)]">
                    {contactDetails.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <div
            className="min-h-72 rounded-3xl bg-cover bg-center shadow-[0_20px_45px_rgba(37,33,30,0.14)]"
            style={{ backgroundImage: "url(/images/hero/hero.jpg)" }}
            role="img"
            aria-label="Showroom van Rudisa Woninginrichting"
          />
        </div>
      </section>

      <CTASection
        title="Kom langs in onze showroom"
        description="Ontdek ons volledige assortiment in Paramaribo en laat u inspireren door onze collectie meubels en interieuroplossingen."
      />
    </>
  );
}
