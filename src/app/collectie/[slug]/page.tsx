import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCatalogCard from "@/components/ProductCatalogCard";
import { getAllCategorySlugs, getCategoryListings } from "@/lib/product-catalog";

type CategoryPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getAllCategorySlugs().map((slug) => ({ slug }));
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const listing = getCategoryListings(slug);

  if (!listing) {
    notFound();
  }

  const { category, products } = listing;

  return (
    <section className="mx-auto w-full max-w-[1720px] px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
      <nav className="text-sm text-[#8a6a4f]">
        <Link href="/" className="transition hover:text-[#6f533d]">Home</Link>
        <span className="px-2 text-[#8f877d]">/</span>
        <span className="text-[#1f1c18]">{category.breadcrumbLabel}</span>
      </nav>

      <div className="mt-7 grid gap-10 lg:grid-cols-[320px_minmax(0,1fr)] xl:grid-cols-[360px_minmax(0,1fr)]">
        <aside className="space-y-10 border-b border-[#ddd5ca] pb-8 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-10">
          <div>
            <h2 className="text-[20px] font-semibold text-[#1f1c18]">{category.leadBadge}</h2>
            <div className="mt-4 inline-flex rounded-md border border-[#d8cfc4] bg-white px-6 py-4 text-xl font-medium text-[#1f1c18]">
              Op voorraad
            </div>
          </div>

          {category.filterSections.map((section) => (
            <section key={section.title} className="border-t border-[#ddd5ca] pt-7">
              <h3 className="text-[20px] font-semibold text-[#1f1c18]">{section.title}</h3>
              <div className="mt-5 space-y-4">
                {section.options.map((option) => (
                  <label key={option.label} className="flex items-center gap-3 text-[18px] text-[#1f1c18]">
                    <input type="checkbox" className="h-5 w-5 rounded border-[#c9c0b5]" />
                    <span>
                      {option.label} <span className="text-[#6b6158]">({option.count})</span>
                    </span>
                  </label>
                ))}
              </div>
            </section>
          ))}
        </aside>

        <div>
          <div>
            <h1 className="font-heading text-5xl text-[#1f1c18] sm:text-6xl">{category.title}</h1>
            <p className="mt-5 max-w-4xl text-lg leading-relaxed text-[#5d534b]">{category.intro}</p>
          </div>

          <section className="mt-12">
            <h2 className="text-[34px] font-semibold text-[#1f1c18]">Populaire filters:</h2>
            <div className="mt-7 grid gap-5 md:grid-cols-3 xl:grid-cols-6">
              {category.popularFilters.map((filter) => (
                <div key={filter.label} className="group overflow-hidden rounded-[18px] bg-[#f6f2eb] pb-4 transition hover:-translate-y-1">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={filter.image}
                      alt={filter.label}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 1280px) 33vw, 16vw"
                    />
                  </div>
                  <p className="px-4 pt-4 text-[17px] font-medium text-[#1f1c18]">{filter.label}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-10 border-t border-[#ddd5ca] pt-10">
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCatalogCard key={product.slug} product={product} />
              ))}
            </div>
          </div>

          <section className="mt-16 border-t border-[#ddd5ca] pt-14">
            <div className="space-y-14">
              {category.contentSections.map((section) => (
                <div key={section.title} className="max-w-6xl">
                  <h2 className="font-heading text-4xl text-[#1f1c18]">{section.title}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-5 text-xl leading-[1.95] text-[#1f1c18]">
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}