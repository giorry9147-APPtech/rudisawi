type ProjectCardProps = {
  title: string;
  location: string;
  image: string;
};

export default function ProjectCard({ title, location, image }: ProjectCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[0_12px_30px_rgba(37,33,30,0.08)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(37,33,30,0.14)]">
      <div className="relative h-64 overflow-hidden">
        <div
          className="h-full w-full bg-cover bg-center transition duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url(${image})` }}
        />
      </div>
      <div className="p-5">
        <h3 className="font-heading text-2xl text-[var(--color-text)]">{title}</h3>
        <p className="mt-2 text-sm text-[var(--color-muted)]">{location}</p>
      </div>
    </article>
  );
}
