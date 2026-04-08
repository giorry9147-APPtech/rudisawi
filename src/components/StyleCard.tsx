type StyleCardProps = {
  name: string;
  summary: string;
};

export default function StyleCard({ name, summary }: StyleCardProps) {
  return (
    <article className="group rounded-2xl border border-black/5 bg-[var(--color-surface)] p-6 shadow-[0_8px_22px_rgba(37,33,30,0.06)] transition duration-400 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(37,33,30,0.1)]">
      <h3 className="font-heading text-2xl text-[var(--color-text)] transition-colors duration-300 group-hover:text-[var(--color-accent)]">
        {name}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">{summary}</p>
    </article>
  );
}
