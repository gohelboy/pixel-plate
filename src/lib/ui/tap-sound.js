const TAP_SOUND_SRC = "/UI_TAP.wav";

let audio;

function getAudio() {
  if (typeof window === "undefined") return null;
  if (!audio) {
    audio = new Audio(TAP_SOUND_SRC);
    audio.preload = "auto";
    audio.volume = 0.35;
  }
  return audio;
}

export function playTapSound() {
  const a = getAudio();
  if (!a) return;
  a.currentTime = 0;
  a.play().catch(() => {
    /* autoplay / gesture policies */
  });
}

export function prefersReducedTapFeedback() {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
