"use client";

import { SmartImage } from "@/components/ui/SmartImage";

interface GalleryImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

interface EditorialGalleryProps {
  images: GalleryImage[];
}

export default function EditorialGallery({ images }: EditorialGalleryProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
      {images.map((img, index) => (
        <div
          key={index}
          className={`relative overflow-hidden ${
            index === 0 ? "col-span-2 row-span-2" : ""
          }`}
        >
          <div className={`relative ${index === 0 ? "h-[300px] sm:h-[400px] lg:h-[500px]" : "h-[150px] sm:h-[190px] lg:h-[240px]"} overflow-hidden`}>
            <SmartImage
              src={img.src}
              alt={img.alt || "Gallery image"}
              className="object-cover hover:scale-105 transition-transform duration-700"
              aspectRatio={index === 0 ? "3/4" : "4/3"}
            />
          </div>
        </div>
      ))}
    </div>
  );
}