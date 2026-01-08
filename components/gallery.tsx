"use client";

import { ProductImage } from "@/models";
import { ImageLightbox } from "./lightbox";
import { useState } from "react";

export const Gallery = ({ images }: { images: ProductImage[] }) => {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxStartIndex, setLightboxStartIndex] = useState(0);
  const handleImageClick = (imageIndex: number) => {
    setLightboxStartIndex(imageIndex);
    setIsLightboxOpen(true);
  };

  return (
    <div className="relative z-110">
      <h1 className="text-center text-4xl md:text-5xl text-white mt-10 mb-8 md:mb-16">
        Gallery
      </h1>
      <div className="grid grid-cols-4 md:grid-cols-12 gap-6 mb-16">
        {images?.map((image, i) => {
          return (
            <div
              key={i}
              onClick={() => handleImageClick(i)}
              className="col-span-4  relative w-full h-64 overflow-hidden md:border border-border/20 hover:border-border transition-all cursor-pointer group"
            >
              <img
                src={`/api/file/${image.url}`}
                alt="car"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
          );
        })}
      </div>

      {isLightboxOpen && (
        <ImageLightbox
          images={images.map((image) => image.url ?? "")}
          startIndex={lightboxStartIndex}
          onClose={() => setIsLightboxOpen(false)}
        />
      )}
    </div>
  );
};
