"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { CONTENT_REVEAL } from "../constants/contentRevealTimings";

export interface RevalContentVisibility {
  photo: boolean;
  badge: boolean;
  title: boolean;
  names: boolean;
  message: boolean;
  signature: boolean;
  letter: boolean;
  letterOpen: boolean;
  memoryCards: boolean;
  buttons: boolean;
}

export function useRevealContent(
  hasLetter: boolean,
  hasMemoryCards: boolean,
  messageLength: number
) {
  const [vis, setVis] = useState<RevalContentVisibility>({
    photo: false,
    badge: false,
    title: false,
    names: false,
    message: false,
    signature: false,
    letter: false,
    letterOpen: false,
    memoryCards: false,
    buttons: false,
  });

  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const schedule = useCallback(() => {
    const t = timersRef.current;
    let delay = CONTENT_REVEAL.INITIAL_DELAY_MS;

    // Photo
    t.push(setTimeout(() => setVis(p => ({ ...p, photo: true })), delay));
    delay += CONTENT_REVEAL.PHOTO_FADE_MS + CONTENT_REVEAL.PHOTO_UNBLUR_MS;

    // Badge
    t.push(setTimeout(() => setVis(p => ({ ...p, badge: true })), delay));
    delay += CONTENT_REVEAL.BADGE_MS + CONTENT_REVEAL.SECTION_GAP_MS;

    // Title
    t.push(setTimeout(() => setVis(p => ({ ...p, title: true })), delay));
    delay += CONTENT_REVEAL.TITLE_MS + CONTENT_REVEAL.SECTION_GAP_MS;

    // Names
    t.push(setTimeout(() => setVis(p => ({ ...p, names: true })), delay));
    delay += CONTENT_REVEAL.NAMES_MS + CONTENT_REVEAL.SECTION_GAP_MS;

    // Message paragraphs
    t.push(setTimeout(() => setVis(p => ({ ...p, message: true })), delay));
    delay += messageLength * CONTENT_REVEAL.MESSAGE_PARAGRAPH_GAP_MS + 600;

    // Signature
    t.push(setTimeout(() => setVis(p => ({ ...p, signature: true })), delay));
    delay += CONTENT_REVEAL.SIGNATURE_MS + CONTENT_REVEAL.SECTION_GAP_MS;

    // Letter envelope (if exists)
    if (hasLetter) {
      t.push(setTimeout(() => setVis(p => ({ ...p, letter: true })), delay));
      delay += CONTENT_REVEAL.LETTER_DELAY_MS + CONTENT_REVEAL.LETTER_OPEN_MS + CONTENT_REVEAL.SECTION_GAP_MS;
    }

    // Memory cards (if exist)
    if (hasMemoryCards) {
      t.push(setTimeout(() => setVis(p => ({ ...p, memoryCards: true })), delay));
      delay += CONTENT_REVEAL.SECTION_GAP_MS;
    }

    // Buttons
    t.push(setTimeout(() => setVis(p => ({ ...p, buttons: true })), delay));
  }, [hasLetter, hasMemoryCards, messageLength]);

  useEffect(() => {
    schedule();
    return () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, [schedule]);

  const openLetter = useCallback(() => {
    setVis(p => ({ ...p, letterOpen: true }));
  }, []);

  return { vis, openLetter };
}