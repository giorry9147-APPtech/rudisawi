"use client";

import Image from "next/image";
import { useState } from "react";

type ProductDetailGalleryProps = {
  title: string;
  images: string[];
};

export default function ProductDetailGallery({ title, images }: ProductDetailGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="grid gap-4 lg:grid-cols-[104px_minmax(0,1fr)]">
      <div className="order-2 flex gap-3 overflow-x-auto lg:order-1 lg:flex-col">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`relative h-24 min-w-24 overflow-hidden rounded-xl border transition ${
              index === activeIndex ? "border-[#8a6a4f]" : "border-[#ddd5ca]"
            }`}
          >
            <Image src={image} alt={`${title} detail ${index + 1}`} fill className="object-cover" sizes="96px" />
          </button>
        ))}
      </div>
      <div className="order-1 overflow-hidden rounded-[28px] border border-[#ddd5ca] bg-white lg:order-2">
        <div className="relative aspect-[5/4] bg-[#f4efe7]">
          <Image
            src={images[activeIndex]}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 1200px) 100vw, 65vw"
          />
        </div>
      </div>
    </div>
  );
}