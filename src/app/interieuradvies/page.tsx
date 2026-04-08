import CTASection from "@/components/CTASection";
import FeatureCard from "@/components/FeatureCard";
import SectionTitle from "@/components/SectionTitle";

const steps = [
  {
    icon: "1",
    title: "Kennismaking",
    description:
      "We bespreken uw wensen, leefstijl en de sfeer die u wilt neerzetten.",
  },
  {
    icon: "2",
    title: "Stijl- en materiaalplan",
    description:
      "U ontvangt een helder voorstel met kleuren, meubels, stoffen en indeling.",
  },
  {
    icon: "3",
    title: "Realisatie",
    description:
      "Van bestelling tot styling op locatie: wij begeleiden het volledige traject.",
  },
];

export default function InterieuradviesPage() {
  return (
    <>
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <SectionTitle
          eyebrow="Interieuradvies"
          title="Persoonlijk advies voor een interieur dat echt klopt"
          description="Van eerste idee tot complete uitwerking. Praktisch, stijlvol en volledig afgestemd op uw woning."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <FeatureCard
              key={step.title}
              icon={step.icon}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </section>
      <CTASection
        title="Plan een persoonlijk interieuradvies"
        description="Samen creëren we een warm, functioneel en tijdloos thuis dat bij u past."
      />
    </>
  );
}
