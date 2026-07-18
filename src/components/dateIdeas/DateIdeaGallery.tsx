import { SmartImage } from "@/components/ui/SmartImage";

const defaultGalleryImages = [
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200",
  "https://images.unsplash.com/photo-1493558103817-58b2924bce98?q=80&w=1200",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200",
  "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200",
  "https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=1200",
  "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1200",
  "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?q=80&w=1200",
];

export default function DateIdeaGallery({ images, ideaTitle }: { images?: string[]; ideaTitle?: string }) {
  const galleryImages = images && images.length > 0 ? images : defaultGalleryImages;
  // Only show up to 3 images
  const displayImages = galleryImages.slice(0, 3);

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-10 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-amber-300">Gallery</p>
        <h2 className="mt-4 text-4xl font-black text-slate-950 sm:text-5xl">Visual inspiration for every date.</h2>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-3">
        {displayImages.map((src, index) => {
          const heights = [380, 300, 340];
          return (
            <div key={`${src}-${index}`} className="overflow-hidden rounded-[32px] bg-slate-950/5 shadow-[0_30px_60px_rgba(15,23,42,0.12)] transition duration-700 hover:-translate-y-1 hover:shadow-[0_40px_90px_rgba(15,23,42,0.18)]">
              <div className="relative w-full overflow-hidden" style={{ minHeight: heights[index] }}>
                <SmartImage src={src} alt={`${ideaTitle || "Date idea"} — romantic visual inspiration for couples`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" variant="gallery" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
