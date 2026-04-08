"use client";

import { useState } from "react";

type ProductDetailTabsProps = {
  sections: {
    title: string;
    paragraphs: string[];
  }[];
};

export default function ProductDetailTabs({ sections }: ProductDetailTabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="mt-14">
      <div className="flex flex-wrap gap-0 border-b border-[#1f1c18]">
        {sections.map((section, index) => (
          <button
            key={section.title}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`border border-b-0 px-7 py-4 text-lg font-semibold transition ${
              index === activeIndex
                ? "border-[#d8b05e] bg-white text-[#1f1c18]"
                : "border-[#d8cfc4] bg-[#f6f2eb] text-[#51463d]"
            }`}
          >
            {section.title}
          </button>
        ))}
      </div>
      <div className="bg-white py-10">
        {sections[activeIndex]?.paragraphs.map((paragraph) => (
          <p key={paragraph} className="max-w-5xl text-xl leading-[1.9] text-[#1f1c18] [&:not(:first-child)]:mt-7">
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}