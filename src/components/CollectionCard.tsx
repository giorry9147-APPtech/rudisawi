import Link from "next/link";

type CollectionCardProps = {
  title: string;
  description: string;
  image: string;
};

export default function CollectionCard({
  title,
  description,
  image,
}: CollectionCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[0_12px_30px_rgba(37,33,30,0.08)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(37,33,30,0.14)]">
      <div
        className="h-56 bg-cover bg-center transition duration-700 group-hover:scale-105"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="p-6">
        <h3 className="font-heading text-2xl text-[var(--color-text)]">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">{description}</p>
        <Link
          href="/collectie"
          className="mt-5 inline-flex items-center text-sm font-semibold text-[var(--color-accent)] transition hover:text-[var(--color-accent-dark)]"
        >
          Ontdek meer
        </Link>
      </div>
    </article>
  );
}
