"use client";

import { useState } from "react";
import Image from "next/image";

interface Props {
  gallery: string[];
  brand: string;
  model: string;
}

export default function GallerySection({ gallery, brand, model }: Props) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? gallery : gallery.slice(0, 3);
  const hasMore = gallery.length > 3;

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 pt-16 md:pt-24">
      <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
        Galerie
      </span>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-6">
        {visible.map((src, i) => (
          <div
            key={src}
            className={`relative overflow-hidden ${
              i === 0 && !showAll
                ? "aspect-[16/10] md:col-span-2 md:row-span-2"
                : "aspect-[4/3]"
            }`}
          >
            <Image
              src={src}
              alt={`${brand} ${model} — photo ${i + 1}`}
              fill
              sizes={
                i === 0 && !showAll
                  ? "(min-width: 768px) 66vw, 100vw"
                  : "(min-width: 768px) 33vw, 100vw"
              }
              className="object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        ))}
      </div>
      {hasMore && (
        <div className="mt-4 text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="font-body text-xs uppercase tracking-widest text-white/50 border border-white/20 px-6 py-2 hover:text-white hover:border-white/40 transition-colors"
          >
            {showAll
              ? "Voir moins"
              : `Voir toutes les photos (${gallery.length})`}
          </button>
        </div>
      )}
    </section>
  );
}
