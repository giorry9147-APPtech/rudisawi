type PageHeroProps = {
  eyebrow: string;
  title: string;
  tagline?: string;
  image?: string;
};

export default function PageHero({
  eyebrow,
  title,
  tagline,
  image = "/images/hero/hero.jpg",
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden">
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(110deg,rgba(28,24,22,0.82)_0%,rgba(28,24,22,0.58)_50%,rgba(28,24,22,0.3)_100%)]" />
      <div className="mx-auto flex min-h-[38vh] w-full max-w-7xl items-end px-4 pb-12 pt-20 sm:px-6 lg:px-10 lg:pb-16">
        <div className="max-w-2xl text-[var(--color-surface)]">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[color:rgb(236_224_208/0.9)]">
            {eyebrow}
          </p>
          <h1 className="font-heading text-4xl leading-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {tagline && (
            <p className="mt-4 text-base italic leading-relaxed text-[color:rgb(241_236_228/0.88)] sm:text-lg">
              {tagline}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
