import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage: "url(/images/hero/hero.jpg)",
        }}
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(110deg,rgba(28,24,22,0.85)_0%,rgba(28,24,22,0.55)_45%,rgba(28,24,22,0.2)_100%)]" />
      <div className="mx-auto flex min-h-[66vh] w-full max-w-7xl items-center px-4 py-18 sm:px-6 lg:px-10 lg:py-24">
        <div className="max-w-2xl text-[var(--color-surface)]">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[color:rgb(236_224_208/0.95)]">
            RUDISA Woning Inrichting
          </p>
          <h1 className="font-heading text-4xl leading-tight sm:text-5xl lg:text-7xl">
            Stijlvolle woninginrichting met karakter
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[color:rgb(241_236_228/0.95)] sm:text-lg">
            Meubels, raamdecoratie en interieuradvies voor een warm en tijdloos
            thuis.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/collectie"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--color-surface)] px-6 text-sm font-semibold text-[var(--color-text)] transition hover:-translate-y-0.5 hover:bg-[var(--color-soft)]"
            >
              Bekijk collectie
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-[color:rgb(255_255_255/0.6)] px-6 text-sm font-semibold text-[var(--color-surface)] transition hover:-translate-y-0.5 hover:bg-[color:rgb(255_255_255/0.12)]"
            >
              Plan adviesgesprek
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
