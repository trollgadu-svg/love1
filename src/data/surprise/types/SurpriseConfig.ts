import type { SurpriseType } from "@/components/home/countdown/types/ThemeConfig";
import type { VideoItem, VoiceMessage } from "@/components/home/countdown/types/MediaItem";
import type { TimelineEvent } from "@/components/home/countdown/types/TimelineEvent";
import type { GuestWish } from "@/components/home/countdown/types/GuestWish";
import type { GalleryImageData } from "@/components/home/countdown/types/GalleryImage";

export interface CountdownConfig {
  enabled: boolean;
  date: string; // ISO 8601
  timezone: string;
}

export interface HeroConfig {
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  revealTitle: string;
  revealDescription: string;
  ctaLabel?: string;
  ctaHelperText?: string;
}

export interface CoupleConfig {
  partnerOne: string;
  partnerTwo: string;
}

export interface CoverConfig {
  image: string;
  mobileImage?: string;
}

export interface MusicConfig {
  enabled: boolean;
  autoplayAfterInteraction: boolean;
  loop: boolean;
  volume: number;
  src: string;
}

export interface LetterConfig {
  enabled: boolean;
  title: string;
  subtitle?: string;
  content: string;
  author: string;
  signature: string;
}

export interface ButtonsConfig {
  share: boolean;
  download: boolean;
  replay: boolean;
}

export interface SEOConfig {
  title: string;
  description: string;
  image: string;
  canonical?: string;
}

export interface AnalyticsConfig {
  enabled: boolean;
  provider?: string;
  events: {
    countdownViewed: boolean;
    revealCompleted: boolean;
    replayClicked: boolean;
    galleryOpened: boolean;
    videoPlayed: boolean;
    letterOpened: boolean;
    shareClicked: boolean;
    downloadClicked: boolean;
  };
}

export interface QuoteConfig {
  text: string;
  signature: string;
}

export interface SurpriseConfig {
  active: boolean;
  type: SurpriseType;
  countdown: CountdownConfig;
  hero: HeroConfig;
  couple: CoupleConfig;
  cover: CoverConfig;
  music: MusicConfig;
  letter: LetterConfig;
  buttons: ButtonsConfig;
  seo: SEOConfig;
  analytics: AnalyticsConfig;
  closingQuote: QuoteConfig;
  gallery: GalleryImageData[];
  videos: VideoItem[];
  voiceMessages: VoiceMessage[];
  timeline: TimelineEvent[];
  guestWishes: GuestWish[];
}
