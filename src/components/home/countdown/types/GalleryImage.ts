export interface GalleryImageData {
  id: string;
  src: string;
  thumbnail?: string;
  alt?: string;
  title?: string;
  caption?: string;
  date?: string;
  location?: string;
  orientation?: "portrait" | "landscape" | "square";
  width?: number;
  height?: number;
  favorite?: boolean;
  tags?: string[];
}

export type GalleryViewMode = "grid" | "masonry" | "large";
export type GallerySortMode = "newest" | "oldest" | "favorites";

export interface GalleryConfig {
  viewMode: GalleryViewMode;
  sortMode: GallerySortMode;
  hasImages: boolean;
  totalImages: number;
  currentIndex: number;
  isViewerOpen: boolean;
}