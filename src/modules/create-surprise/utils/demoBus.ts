"use client";

export type LabDemoId = "birthday" | "anniversary" | "proposal";

const EVENT_NAME = "loveverse:open-demo";

/** Request the Live Lab to open a specific experience. */
export function requestDemoOpen(id: LabDemoId) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: id }));
}

/** Subscribe to demo-open requests. Returns an unsubscribe function. */
export function onDemoOpenRequest(handler: (id: LabDemoId) => void): () => void {
  const listener = (e: Event) => {
    const detail = (e as CustomEvent).detail as LabDemoId;
    if (detail) handler(detail);
  };
  window.addEventListener(EVENT_NAME, listener);
  return () => window.removeEventListener(EVENT_NAME, listener);
}