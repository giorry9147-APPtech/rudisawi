type TestimonialCardProps = {
  quote: string;
  name: string;
  project: string;
};

export default function TestimonialCard({
  quote,
  name,
  project,
}: TestimonialCardProps) {
  return (
    <article className="rounded-2xl border border-black/5 bg-[var(--color-surface)] p-7 shadow-[0_10px_28px_rgba(37,33,30,0.06)]">
      <p className="text-base leading-relaxed text-[var(--color-text)]">&ldquo;{quote}&rdquo;</p>
      <p className="mt-5 font-medium text-[var(--color-text)]">{name}</p>
      <p className="text-sm text-[var(--color-muted)]">{project}</p>
    </article>
  );
}
