"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { CatalogListingItem } from "@/lib/product-catalog";

type ProductCatalogCardProps = {
  product: CatalogListingItem;
};

export default function ProductCatalogCard({ product }: ProductCatalogCardProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const hasMultipleImages = product.images.length > 1;

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? product.images.length - 1 : current - 1,
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      current === product.images.length - 1 ? 0 : current + 1,
    );
  };

  return (
    <article className="overflow-hidden rounded-[22px] border border-[#ddd5ca] bg-white shadow-[0_8px_22px_rgba(37,33,30,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(37,33,30,0.12)]">
      <Link href={product.href} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-[#f3eee5]">
          <Image
            src={product.images[activeIndex]}
            alt={product.title}
            fill
            className="object-cover transition duration-500 hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, (max-width: 1400px) 50vw, 25vw"
          />

          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            {product.inStock ? (
              <span className="rounded-md bg-[#d7b15a] px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] text-white">
                Op voorraad
              </span>
            ) : null}
            <span className="rounded-md bg-[rgba(255,255,255,0.92)] px-3 py-1 text-xs font-semibold text-[#5f5449] shadow-sm">
              {product.brand}
            </span>
          </div>

          {hasMultipleImages ? (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.preventDefault();
                  showPrevious();
                }}
                aria-label={`Vorige foto van ${product.title}`}
                className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-[#2a251f] shadow"
              >
                ←
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.preventDefault();
                  showNext();
                }}
                aria-label={`Volgende foto van ${product.title}`}
                className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-[#2a251f] shadow"
              >
                →
              </button>
            </>
          ) : null}
        </div>
      </Link>

      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8b7c6a]">
          {product.popularFilter}
        </p>
        <Link href={product.href} className="mt-2 block font-heading text-[30px] font-semibold leading-tight text-[#1f1c18]">
          {product.title}
        </Link>
        <p className="mt-2 text-sm text-[#6b6158]">
          {product.style} • {product.material} • {product.seating}
        </p>

        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-sm text-[#6b6158]">Vanaf</p>
            <p className="text-[34px] font-semibold leading-none text-[#1f1c18]">
              {product.price.replace("Vanaf ", "")}
            </p>
          </div>
          <Link
            href={product.href}
            className="inline-flex items-center justify-center rounded-full border border-[#d8cfc4] px-4 py-2 text-sm font-semibold text-[#1f1c18] transition hover:border-[#8a6a4f] hover:text-[#8a6a4f]"
          >
            Bekijk product
          </Link>
        </div>
      </div>
    </article>
  );
}
