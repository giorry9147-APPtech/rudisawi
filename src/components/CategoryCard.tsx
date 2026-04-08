import Link from "next/link";

type CategoryCardProps = {
  title: string;
  image: string;
  href?: string;
};

export default function CategoryCard({
  title,
  image,
  href = "/collectie",
}: CategoryCardProps) {
  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[0_12px_30px_rgba(37,33,30,0.08)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(37,33,30,0.14)]"
      aria-label={`Bekijk categorie ${title}`}
    >
      <div
        className="h-52 w-full bg-cover bg-center transition duration-700 group-hover:scale-105"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="border-t border-black/5 bg-[#cfc5b6] px-5 py-3">
        <h3 className="text-center font-heading text-3xl text-[var(--color-text)]">{title}</h3>
      </div>
    </Link>
  );
}
