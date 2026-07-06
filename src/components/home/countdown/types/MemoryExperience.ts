export interface GalleryImage {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  caption?: string;
  date?: string;
}

export interface VideoMemory {
  src: string;
  poster?: string;
  title?: string;
  caption?: string;
  duration?: number;
}

export interface VoiceMemory {
  src: string;
  title?: string;
  duration?: number;
  waveform?: number[];
}

export interface TimelineEvent {
  date: string;
  title: string;
  description?: string;
  icon?: string;
  photo?: string;
}

export interface GuestWish {
  name: string;
  relationship?: string;
  photo?: string;
  message: string;
  date: string;
}

export interface MemoryStats {
  yearsTogether?: number;
  photosShared?: number;
  specialMemories?: number;
  messages?: number;
  wishes?: number;
}

export interface MemoryExperienceData {
  gallery?: GalleryImage[];
  videos?: VideoMemory[];
  voiceMessages?: VoiceMemory[];
  timeline?: TimelineEvent[];
  guestWishes?: GuestWish[];
  stats?: MemoryStats;
}

export type MemoryTab = "gallery" | "timeline" | "videos" | "voice" | "wishes";