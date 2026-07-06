export interface VideoItem {
  id: string;
  src: string;
  poster?: string;
  title?: string;
  caption?: string;
  duration?: number;
  quality?: string;
}

export interface VoiceMessage {
  id: string;
  src: string;
  name?: string;
  title?: string;
  duration?: number;
  date?: string;
  avatar?: string;
  waveform?: number[];
}

export interface MediaCollection {
  videos: VideoItem[];
  voiceMessages: VoiceMessage[];
}

export type MediaFilter = "all" | "videos" | "voice" | "favorites";

export interface MediaPlayerState {
  isPlaying: boolean;
  isPaused: boolean;
  isBuffering: boolean;
  isCompleted: boolean;
  isError: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  playbackRate: number;
  isFullscreen: boolean;
  isPiP: boolean;
}