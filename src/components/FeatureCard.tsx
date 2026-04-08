type FeatureCardProps = {
  icon: string;
  title: string;
  description: string;
};

export default function FeatureCard({
  icon,
  title,
  description,
}: FeatureCardProps) {
  return (
    <article className="rounded-2xl border border-black/5 bg-white p-6 shadow-[0_8px_22px_rgba(37,33,30,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(37,33,30,0.1)]">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-soft)] text-lg text-[var(--color-accent)]">
        {icon}
      </span>
      <h3 className="mt-4 font-heading text-2xl text-[var(--color-text)]">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">{description}</p>
    </article>
  );
}
