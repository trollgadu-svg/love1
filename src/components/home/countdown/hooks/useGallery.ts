"use client";

import { useState, useMemo, useCallback } from "react";
import type { GalleryImageData, GalleryViewMode, GallerySortMode } from "../types/GalleryImage";

interface UseGalleryOptions {
  images: GalleryImageData[];
  defaultView?: GalleryViewMode;
}

export function useGallery({ images, defaultView = "masonry" }: UseGalleryOptions) {
  const [viewMode, setViewMode] = useState<GalleryViewMode>(defaultView);
  const [sortMode, setSortMode] = useState<GallerySortMode>("newest");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  const sortedImages = useMemo(() => {
    const sorted = [...images];
    switch (sortMode) {
      case "newest":
        return sorted.sort((a, b) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime());
      case "oldest":
        return sorted.sort((a, b) => new Date(a.date || 0).getTime() - new Date(b.date || 0).getTime());
      case "favorites":
        return sorted.sort((a, b) => (b.favorite ? 1 : 0) - (a.favorite ? 1 : 0));
      default:
        return sorted;
    }
  }, [images, sortMode]);

  const openViewer = useCallback((index: number) => {
    setCurrentIndex(index);
    setIsViewerOpen(true);
  }, []);

  const closeViewer = useCallback(() => {
    setIsViewerOpen(false);
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % sortedImages.length);
  }, [sortedImages.length]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + sortedImages.length) % sortedImages.length);
  }, [sortedImages.length]);

  const hasImages = images.length > 0;

  return {
    viewMode,
    setViewMode,
    sortMode,
    setSortMode,
    currentIndex,
    isViewerOpen,
    sortedImages,
    openViewer,
    closeViewer,
    goNext,
    goPrev,
    hasImages,
    totalImages: images.length,
  };
}