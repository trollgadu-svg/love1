"use client";

import { useState, useRef, useCallback, useEffect } from "react";

export interface VideoPlayerState {
  isPlaying: boolean;
  isPaused: boolean;
  isBuffering: boolean;
  isCompleted: boolean;
  isError: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  playbackRate: number;
}

export function useVideoPlayer(videoRef: React.RefObject<HTMLVideoElement | null>) {
  const [state, setState] = useState<VideoPlayerState>({
    isPlaying: false,
    isPaused: true,
    isBuffering: false,
    isCompleted: false,
    isError: false,
    currentTime: 0,
    duration: 0,
    volume: 1,
    playbackRate: 1,
  });

  const updateState = useCallback((updates: Partial<VideoPlayerState>) => {
    setState((prev) => ({ ...prev, ...updates }));
  }, []);

  const play = useCallback(() => {
    videoRef.current?.play().catch(() => {});
  }, [videoRef]);

  const pause = useCallback(() => {
    videoRef.current?.pause();
  }, [videoRef]);

  const toggle = useCallback(() => {
    if (state.isPlaying) {
      pause();
    } else {
      play();
    }
  }, [state.isPlaying, play, pause]);

  const seek = useCallback((time: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      updateState({ currentTime: time });
    }
  }, [videoRef, updateState]);

  const setVolume = useCallback((volume: number) => {
    if (videoRef.current) {
      videoRef.current.volume = volume;
      updateState({ volume });
    }
  }, [videoRef, updateState]);

  const setPlaybackRate = useCallback((rate: number) => {
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
      updateState({ playbackRate: rate });
    }
  }, [videoRef, updateState]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handlePlay = () => updateState({ isPlaying: true, isPaused: false, isCompleted: false });
    const handlePause = () => updateState({ isPlaying: false, isPaused: true });
    const handleEnded = () => updateState({ isPlaying: false, isPaused: false, isCompleted: true });
    const handleWaiting = () => updateState({ isBuffering: true });
    const handlePlaying = () => updateState({ isBuffering: false });
    const handleError = () => updateState({ isError: true, isPlaying: false, isBuffering: false });
    const handleTimeUpdate = () => updateState({ currentTime: video.currentTime });
    const handleLoadedMetadata = () => updateState({ duration: video.duration });

    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);
    video.addEventListener("ended", handleEnded);
    video.addEventListener("waiting", handleWaiting);
    video.addEventListener("playing", handlePlaying);
    video.addEventListener("error", handleError);
    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("loadedmetadata", handleLoadedMetadata);

    return () => {
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
      video.removeEventListener("ended", handleEnded);
      video.removeEventListener("waiting", handleWaiting);
      video.removeEventListener("playing", handlePlaying);
      video.removeEventListener("error", handleError);
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
    };
  }, [videoRef, updateState]);

  return {
    state,
    play,
    pause,
    toggle,
    seek,
    setVolume,
    setPlaybackRate,
    updateState,
  };
}