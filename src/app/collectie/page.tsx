import CategoryCard from "@/components/CategoryCard";
import SectionTitle from "@/components/SectionTitle";
import { categoryCards } from "@/data/catalog";

export default function CollectiePage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
      <SectionTitle
        eyebrow="Collectie"
        title="Meubels en decoratie met een verfijnde uitstraling"
        description="Kies een categorie en blader direct door producten met prijsweergave, showroommodellen en contactopties."
      />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categoryCards.map((category) => (
          <CategoryCard
            key={category.title}
            title={category.title}
            image={category.image}
            href={category.href}
          />
        ))}
      </div>
    </div>
  );
}
