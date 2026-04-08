import Link from "next/link";
import { notFound } from "next/navigation";
import ProductDetailGallery from "@/components/ProductDetailGallery";
import ProductDetailTabs from "@/components/ProductDetailTabs";
import { contactDetails, whatsappUrl } from "@/data/contact";
import { getAllCategorySlugs, getCategoryBySlug, getCategoryListings, getProductByCategoryAndSlug } from "@/lib/product-catalog";

type ProductDetailPageProps = {
  params: Promise<{
    slug: string;
    productSlug: string;
  }>;
};

export function generateStaticParams() {
  return getAllCategorySlugs().flatMap((slug) => {
    const listing = getCategoryListings(slug);
    return (listing?.products ?? []).map((product) => ({ slug, productSlug: product.slug }));
  });
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug, productSlug } = await params;
  const category = getCategoryBySlug(slug);
  const product = getProductByCategoryAndSlug(slug, productSlug);

  if (!category || !product) {
    notFound();
  }

  return (
    <section className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
      <nav className="text-sm text-[#8a6a4f]">
        <Link href="/" className="transition hover:text-[#6f533d]">Home</Link>
        <span className="px-2 text-[#8f877d]">/</span>
        <Link href={`/collectie/${slug}`} className="transition hover:text-[#6f533d]">{category.breadcrumbLabel}</Link>
        <span className="px-2 text-[#8f877d]">/</span>
        <span className="text-[#1f1c18]">{product.title}</span>
      </nav>

      <div className="mt-8 grid gap-12 xl:grid-cols-[minmax(0,1.45fr)_420px]">
        <ProductDetailGallery title={product.title} images={product.images} />

        <aside className="h-fit rounded-[26px] bg-[#f8f6f2] p-8 shadow-[0_10px_30px_rgba(37,33,30,0.06)] xl:sticky xl:top-24">
          <p className="text-lg text-[#5f5449]">{product.brand}</p>
          <h1 className="mt-3 font-heading text-5xl leading-tight text-[#1f1c18]">{product.title}</h1>
          <p className="mt-4 text-[20px] text-[#1f1c18]">{product.price}</p>

          <div className="mt-6 space-y-2 text-[18px] text-[#1f1c18]">
            <p><span className="font-semibold">Bezorgd in circa:</span> {product.leadTime}</p>
            <p><span className="font-semibold">Materiaal:</span> {product.material}</p>
            <p><span className="font-semibold">Woonstijl:</span> {product.style}</p>
            <p><span className="font-semibold">Uitvoering:</span> {product.seating}</p>
          </div>

          <div className="mt-8 grid gap-3">
            <Link
              href={product.inquiryUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-md bg-[#6b964c] px-6 py-4 text-center text-[18px] font-semibold text-white transition hover:bg-[#587d3f]"
            >
              Vraag offerte aan
            </Link>
            <Link
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-md border border-[#1f1c18] px-6 py-4 text-center text-[18px] font-semibold text-[#1f1c18] transition hover:border-[#8a6a4f] hover:text-[#8a6a4f]"
            >
              WhatsApp direct
            </Link>
          </div>

          <div className="mt-8 space-y-3 border-t border-[#ddd5ca] pt-8 text-[18px] text-[#1f1c18]">
            <p><span className="font-semibold">Eigen bezorgdienst,</span> snel en vakkundig</p>
            <p><span className="font-semibold">Betaling bij levering</span> mogelijk</p>
            <p><span className="font-semibold">Unieke showroom,</span> ruim 3000m2</p>
            <p><span className="font-semibold">Persoonlijk advies</span> in winkel of online</p>
            <p><span className="font-semibold">Contact:</span> {contactDetails.phone}</p>
          </div>
        </aside>
      </div>

      <ProductDetailTabs sections={product.detailSections} />
    </section>
  );
}