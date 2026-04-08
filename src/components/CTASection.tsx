import Link from "next/link";

type CTASectionProps = {
  title: string;
  description: string;
};

export default function CTASection({ title, description }: CTASectionProps) {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-14 sm:px-6 lg:px-10 lg:pb-16">
      <div className="rounded-3xl bg-[linear-gradient(135deg,#3b312c_0%,#5a4a40_100%)] px-6 py-11 text-[var(--color-surface)] shadow-[0_20px_45px_rgba(37,33,30,0.24)] sm:px-10 lg:px-12 lg:py-12">
        <h2 className="font-heading text-3xl leading-tight sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[color:rgb(245_239_230/0.95)] sm:text-base">
          {description}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--color-surface)] px-6 text-sm font-semibold text-[var(--color-text)] transition hover:-translate-y-0.5 hover:bg-[var(--color-soft)]"
          >
            Neem contact op
          </Link>
          <Link
            href="/over-ons"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-[color:rgb(255_255_255/0.7)] px-6 text-sm font-semibold text-[var(--color-surface)] transition hover:-translate-y-0.5 hover:bg-[color:rgb(255_255_255/0.12)]"
          >
            Bezoek de showroom
          </Link>
        </div>
      </div>
    </section>
  );
}
