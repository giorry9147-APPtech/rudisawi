"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductItem } from "@/data/catalog";

type ProductSliderCardProps = {
  product: ProductItem;
};

export default function ProductSliderCard({ product }: ProductSliderCardProps) {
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
    <article className="overflow-hidden rounded-[28px] border border-black/5 bg-white shadow-[0_18px_45px_rgba(37,33,30,0.08)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_55px_rgba(37,33,30,0.12)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-soft)]">
        <Image
          src={product.images[activeIndex]}
          alt={product.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {hasMultipleImages ? (
          <>
            <button
              type="button"
              aria-label={`Vorige foto van ${product.title}`}
              onClick={showPrevious}
              className="absolute left-4 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[color:rgb(255_255_255/0.86)] text-lg text-[var(--color-text)] shadow transition hover:bg-white"
            >
              ←
            </button>
            <button
              type="button"
              aria-label={`Volgende foto van ${product.title}`}
              onClick={showNext}
              className="absolute right-4 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[color:rgb(255_255_255/0.86)] text-lg text-[var(--color-text)] shadow transition hover:bg-white"
            >
              →
            </button>
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-[color:rgb(35_32_29/0.2)] px-3 py-2 backdrop-blur-sm">
              {product.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  aria-label={`Ga naar foto ${index + 1} van ${product.title}`}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2.5 w-2.5 rounded-full transition ${
                    index === activeIndex ? "bg-white" : "bg-white/45"
                  }`}
                />
              ))}
            </div>
          </>
        ) : null}
      </div>

      <div className="p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-[var(--color-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
            {product.category}
          </span>
          <span className="text-sm font-medium text-[var(--color-muted)]">
            {product.price}
          </span>
        </div>

        <h3 className="mt-4 font-heading text-3xl text-[var(--color-text)]">
          {product.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
          {product.description}
        </p>

        <dl className="mt-5 space-y-3 text-sm text-[var(--color-text)]">
          {product.model ? (
            <div className="flex flex-col gap-1 sm:flex-row sm:gap-2">
              <dt className="font-semibold">Model:</dt>
              <dd>{product.model}</dd>
            </div>
          ) : null}
          {product.size ? (
            <div className="flex flex-col gap-1 sm:flex-row sm:gap-2">
              <dt className="font-semibold">Afmeting:</dt>
              <dd>{product.size}</dd>
            </div>
          ) : null}
          {product.colors?.length ? (
            <div className="flex flex-col gap-2">
              <dt className="font-semibold">Kleuropties:</dt>
              <dd className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <span
                    key={color}
                    className="rounded-full border border-black/10 bg-[var(--color-surface)] px-3 py-1 text-xs font-medium text-[var(--color-text)]"
                  >
                    {color}
                  </span>
                ))}
              </dd>
            </div>
          ) : null}
        </dl>
      </div>
    </article>
  );
}
