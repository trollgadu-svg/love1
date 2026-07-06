"use client";

import NextImage from "next/image";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { LUXURY_GOLD, WARM_WHITE, GOLD_BORDER, GOLD_GLOW } from "./constants";
import { useGallery } from "./hooks/useGallery";
import { useLuxuryMotion } from "./hooks/useLuxuryMotion";
import type { GalleryImageData } from "./types/GalleryImage";
import { Image as ImageIcon, X, ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { luxuryInteractions, motionPresets } from "./constants/motionPresets";

interface MemoryGalleryProps {
  images: GalleryImageData[];
  visible: boolean;
}

function EmptyGallery() {
  return (
    <motion.div
      className="flex flex-col items-center justify-center py-16 gap-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center"
        style={{ backgroundColor: `${LUXURY_GOLD}10`, border: `1px solid ${GOLD_BORDER}` }}
      >
        <ImageIcon size={24} style={{ color: `${LUXURY_GOLD}66` }} />
      </div>
      <p className="text-sm font-light" style={{ color: "rgba(245,240,235,0.4)" }}>
        No memories yet
      </p>
    </motion.div>
  );
}

function GalleryCard({
  image,
  index,
  onClick,
  layoutId,
}: {
  image: GalleryImageData;
  index: number;
  onClick: () => void;
  layoutId: string;
}) {
  const { slideUp } = useLuxuryMotion({ spring: "LUXURY" });

  return (
    <motion.button
      layoutId={layoutId}
      className="relative rounded-xl overflow-hidden group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0F0F]"
      style={{
        border: `1px solid ${GOLD_BORDER}`,
        boxShadow: `0 2px 12px rgba(0,0,0,0.2)`,
      }}
      variants={slideUp}
      initial="hidden"
      animate="visible"
      custom={index}
      onClick={onClick}
      whileHover={{
        y: -4,
        scale: 1.01,
        boxShadow: `0 8px 30px ${GOLD_GLOW}`,
        transition: motionPresets.hover,
      }}
      whileTap={luxuryInteractions.tap}
      aria-label={image.alt || image.title || "Gallery image"}
    >
      {/* Image */}
      <div className="relative w-full h-full min-h-[200px]">
        <NextImage
          src={image.thumbnail || image.src}
          alt={image.alt || ""}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Glass overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Hover details */}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          {image.title && (
            <p className="text-xs font-medium text-white truncate">{image.title}</p>
          )}
          {image.date && (
            <p className="text-[10px] text-white/60">{image.date}</p>
          )}
        </div>

        {/* Favorite indicator */}
        {image.favorite && (
          <div className="absolute top-2 right-2">
            <Heart size={12} className="fill-[#C9A84C] text-[#C9A84C]" />
          </div>
        )}
      </div>
    </motion.button>
  );
}

function GalleryViewer({
  images,
  currentIndex,
  onClose,
  onNext,
  onPrev,
  isOpen,
}: {
  images: GalleryImageData[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  isOpen: boolean;
}) {
  const current = images[currentIndex];

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0"
            style={{ backgroundColor: "rgba(15,15,15,0.95)", backdropFilter: "blur(20px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Close button */}
          <button
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70"
            style={{ backgroundColor: "rgba(255,255,255,0.05)", border: `1px solid ${GOLD_BORDER}` }}
            onClick={onClose}
            aria-label="Close viewer"
          >
            <X size={16} style={{ color: WARM_WHITE }} />
          </button>

          {/* Counter */}
          <div
            className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full text-xs font-medium"
            style={{ backgroundColor: "rgba(0,0,0,0.5)", color: `${LUXURY_GOLD}CC` }}
          >
            {currentIndex + 1} / {images.length}
          </div>

          {/* Previous */}
          <button
            className="absolute left-4 z-10 w-10 h-10 rounded-full flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70"
            style={{ backgroundColor: "rgba(255,255,255,0.05)", border: `1px solid ${GOLD_BORDER}` }}
            onClick={onPrev}
            aria-label="Previous image"
          >
            <ChevronLeft size={16} style={{ color: WARM_WHITE }} />
          </button>

          {/* Image */}
          <motion.div
            className="relative z-10 max-w-[80vw] max-h-[80vh]"
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <NextImage
              src={current.src}
              alt={current.alt || ""}
              width={1600}
              height={1000}
              className="max-h-[80vh] w-auto max-w-full rounded-xl object-contain"
              style={{ boxShadow: `0 0 60px ${GOLD_GLOW}` }}
            />

            {/* Details */}
            {(current.title || current.caption || current.date) && (
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent rounded-b-xl">
                {current.title && (
                  <p className="text-sm font-medium text-white">{current.title}</p>
                )}
                {current.caption && (
                  <p className="text-xs text-white/70 mt-1">{current.caption}</p>
                )}
                {current.date && (
                  <p className="text-[10px] text-white/50 mt-1">{current.date}</p>
                )}
              </div>
            )}
          </motion.div>

          {/* Next */}
          <button
            className="absolute right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70"
            style={{ backgroundColor: "rgba(255,255,255,0.05)", border: `1px solid ${GOLD_BORDER}` }}
            onClick={onNext}
            aria-label="Next image"
          >
            <ChevronRight size={16} style={{ color: WARM_WHITE }} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function MemoryGallery({ images, visible }: MemoryGalleryProps) {
  const gallery = useGallery({ images });
  const { stagger, slideUp } = useLuxuryMotion({ spring: "LUXURY" });

  if (!visible) return null;

  return (
    <div className="w-full">
      {/* Section Header */}
      <motion.div
        className="flex flex-col items-center lg:items-start gap-3 mb-8"
        variants={slideUp}
        initial="hidden"
        animate={visible ? "visible" : "hidden"}
      >
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
          style={{
            backgroundColor: "rgba(201, 168, 76, 0.08)",
            border: "1px solid rgba(201, 168, 76, 0.2)",
          }}
        >
          <span className="text-[11px] font-semibold tracking-[0.08em] uppercase" style={{ color: LUXURY_GOLD }}>
            Our Memories
          </span>
        </div>

        <h3
          className="font-serif text-[clamp(1.5rem,3vw,2.2rem)] font-bold leading-[1.1]"
          style={{ color: WARM_WHITE }}
        >
          Every Moment Has A Story
        </h3>

        <p className="text-sm font-light" style={{ color: "rgba(245,240,235,0.5)" }}>
          A collection of moments carefully preserved forever.
        </p>
      </motion.div>

      {/* Gallery Content */}
      {!gallery.hasImages ? (
        <EmptyGallery />
      ) : (
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3"
          variants={stagger}
          initial="hidden"
          animate={visible ? "visible" : "hidden"}
        >
          <LayoutGroup id="gallery">
            {gallery.sortedImages.map((img, i) => (
              <GalleryCard
                key={img.id}
                image={img}
                index={i}
                layoutId={`gallery-${img.id}`}
                onClick={() => gallery.openViewer(i)}
              />
            ))}
          </LayoutGroup>
        </motion.div>
      )}

      {/* Fullscreen Viewer */}
      <GalleryViewer
        images={gallery.sortedImages}
        currentIndex={gallery.currentIndex}
        isOpen={gallery.isViewerOpen}
        onClose={gallery.closeViewer}
        onNext={gallery.goNext}
        onPrev={gallery.goPrev}
      />
    </div>
  );
}
