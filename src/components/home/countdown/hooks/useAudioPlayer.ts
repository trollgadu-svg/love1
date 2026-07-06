"use client";

import { useState, useRef, useCallback, useEffect } from "react";

export interface AudioPlayerState {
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

export function useAudioPlayer(audioRef: React.RefObject<HTMLAudioElement | null>) {
  const [state, setState] = useState<AudioPlayerState>({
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

  const updateState = useCallback((updates: Partial<AudioPlayerState>) => {
    setState((prev) => ({ ...prev, ...updates }));
  }, []);

  const play = useCallback(() => {
    audioRef.current?.play().catch(() => {});
  }, [audioRef]);

  const pause = useCallback(() => {
    audioRef.current?.pause();
  }, [audioRef]);

  const toggle = useCallback(() => {
    if (state.isPlaying) {
      pause();
    } else {
      play();
    }
  }, [state.isPlaying, play, pause]);

  const seek = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      updateState({ currentTime: time });
    }
  }, [audioRef, updateState]);

  const setVolume = useCallback((volume: number) => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      updateState({ volume });
    }
  }, [audioRef, updateState]);

  const setPlaybackRate = useCallback((rate: number) => {
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
      updateState({ playbackRate: rate });
    }
  }, [audioRef, updateState]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => updateState({ isPlaying: true, isPaused: false, isCompleted: false });
    const handlePause = () => updateState({ isPlaying: false, isPaused: true });
    const handleEnded = () => updateState({ isPlaying: false, isPaused: false, isCompleted: true });
    const handleWaiting = () => updateState({ isBuffering: true });
    const handlePlaying = () => updateState({ isBuffering: false });
    const handleError = () => updateState({ isError: true, isPlaying: false, isBuffering: false });
    const handleTimeUpdate = () => updateState({ currentTime: audio.currentTime });
    const handleLoadedMetadata = () => updateState({ duration: audio.duration });

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("waiting", handleWaiting);
    audio.addEventListener("playing", handlePlaying);
    audio.addEventListener("error", handleError);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("waiting", handleWaiting);
      audio.removeEventListener("playing", handlePlaying);
      audio.removeEventListener("error", handleError);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
    };
  }, [audioRef, updateState]);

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