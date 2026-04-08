import CategoryCard from "@/components/CategoryCard";
import CTASection from "@/components/CTASection";
import Hero from "@/components/Hero";
import ProductSliderCard from "@/components/ProductSliderCard";
import ProjectCard from "@/components/ProjectCard";
import SectionTitle from "@/components/SectionTitle";
import { categoryCards, featuredProducts } from "@/data/catalog";

// const whyRudisa = [
//   {
//     icon: "✦",
//     title: "Persoonlijk interieuradvies",
//     description:
//       "We luisteren naar uw wensen en vertalen die naar een interieur dat bij uw leven past.",
//   },
//   {
//     icon: "◆",
//     title: "Kwaliteit en vakmanschap",
//     description:
//       "Selectie van hoogwaardige merken en materialen met oog voor afwerking en comfort.",
//   },
//   {
//     icon: "▣",
//     title: "Complete woninginrichting",
//     description:
//       "Van woonkamer tot raambekleding: alles wordt op elkaar afgestemd tot een geheel.",
//   },
//   {
//     icon: "◍",
//     title: "Unieke collecties",
//     description:
//       "Bijzondere meubels en accessoires die karakter toevoegen aan uw woning.",
//   },
//   {
//     icon: "✓",
//     title: "Betrouwbare service",
//     description:
//       "Heldere communicatie, zorgvuldige planning en begeleiding van idee tot oplevering.",
//   },
// ];


const projects = [
  {
    title: "Woonkamer Kwatta",
    location: "Paramaribo",
    image:
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Eetkamer Blauwgrond",
    location: "Paramaribo-Noord",
    image:
      "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Make-over Maretraite",
    location: "Wanica",
    image:
      "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Appartement Rainville",
    location: "Commewijne",
    image:
      "https://images.unsplash.com/photo-1613545325278-f24b0cae1224?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
        <div className="grid grid-flow-col auto-cols-[84%] gap-5 overflow-x-auto pb-2 pr-4 [scrollbar-width:none] [-ms-overflow-style:none] sm:auto-cols-[48%] lg:grid-flow-row lg:auto-cols-auto lg:grid-cols-4 lg:overflow-visible [&::-webkit-scrollbar]:hidden">
          {categoryCards.map((category) => (
            <div key={category.title} className="min-w-0">
              <CategoryCard
                title={category.title}
                image={category.image}
                href={category.href}
              />
            </div>
          ))}
        </div>
      </section>

      {/* <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
        <SectionTitle
          eyebrow="Waarom RUDISA"
          title="Een complete en zorgeloze interieurervaring"
          description="Wij combineren creativiteit, vakmanschap en persoonlijke aandacht in elk project."
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyRudisa.map((item) => (
            <FeatureCard
              key={item.title}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </section> */}

      <section className="bg-[var(--color-surface)] py-14 lg:py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <SectionTitle
            eyebrow="Uitgelichte collectie"
            title="Foto's uit de collectie"
            description="De beelden hieronder komen rechtstreeks uit uw lokale productmap in public/images."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.slice(0, 6).map((product) => (
              <ProductSliderCard
                key={product.slug}
                product={product}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
        <SectionTitle
          eyebrow="Projecten"
          title="Recent gerealiseerde interieurs"
          description="Van losse ruimtes tot volledige make-overs met een doordachte stijlvisie."
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              location={project.location}
              image={project.image}
            />
          ))}
        </div>
      </section>

      <CTASection
        title="Op zoek naar een interieur dat echt bij u past?"
        description="Maak een afspraak voor persoonlijk advies of kom de sfeer van onze showroom zelf ervaren."
      />
    </>
  );
}
