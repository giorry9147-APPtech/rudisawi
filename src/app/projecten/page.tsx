import ProjectCard from "@/components/ProjectCard";
import SectionTitle from "@/components/SectionTitle";

const projects = [
  {
    title: "Moderne woonkamer",
    location: "Utrecht",
    image:
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Landelijke eetkamer",
    location: "Amersfoort",
    image:
      "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Complete make-over",
    location: "Zwolle",
    image:
      "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Appartement inrichting",
    location: "Amsterdam",
    image:
      "https://images.unsplash.com/photo-1613545325278-f24b0cae1224?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Slaapkamer restyling",
    location: "Arnhem",
    image:
      "https://images.unsplash.com/photo-1616627547584-bf28cee262db?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Raamdecoratie op maat",
    location: "Apeldoorn",
    image:
      "https://images.unsplash.com/photo-1615529162924-f86053884612?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function ProjectenPage() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
      <SectionTitle
        eyebrow="Projecten"
        title="Interieurs gerealiseerd met oog voor detail"
        description="Een greep uit onze recente trajecten in verschillende woonstijlen en woningtypes."
      />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard
            key={`${project.title}-${project.location}`}
            title={project.title}
            location={project.location}
            image={project.image}
          />
        ))}
      </div>
    </section>
  );
}
