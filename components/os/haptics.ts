// Haptic feedback for taps on phones. Desktops have nothing to vibrate, so
// this does nothing there.
//
// - Android (Chrome and other Chromium browsers, such as Samsung Internet):
//   the Vibration API, with a different length or pattern per kind of tap.
// - iPhone (Safari on iOS 18+): there is no Vibration API, but toggling an
//   <input type="checkbox" switch> plays the system's light "tick". It has one
//   strength only, and must run inside the tap's event handler.

import type { Feedback } from "./feedback";

/** Android: vibration length in ms, or an on/off/on… pattern. */
const PATTERNS: Record<Feedback, number | number[]> = {
  tap: 10, // buttons, links, tabs, rows
  open: 10, // icons, cards: opening a window
  close: 18, // window close buttons
  press: 18, // maximise, minimise
  boot: [14, 70, 30], // powering on
  off: 34, // powering off
  success: [10, 60, 16], // contact form sent
  error: [18, 50, 18, 50, 18], // contact form not filled in
};

/** iPhone: how many ticks, 110ms apart. */
const TICKS: Record<Feedback, number> = { tap: 1, open: 1, close: 1, press: 1, boot: 2, off: 1, success: 2, error: 3 };

const isTouch = () => typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
const canVibrate = () => typeof navigator !== "undefined" && typeof navigator.vibrate === "function";

function tick() {
  const label = document.createElement("label");
  label.setAttribute("aria-hidden", "true");
  label.style.display = "none";
  const input = document.createElement("input");
  input.type = "checkbox";
  input.setAttribute("switch", "");
  label.appendChild(input);
  // Outside .scene, so the click listener in OS.tsx ignores it.
  document.head.appendChild(label);
  label.click();
  label.remove();
}

export function haptic(kind: Feedback) {
  if (!isTouch()) return;
  try {
    if (canVibrate()) {
      navigator.vibrate(PATTERNS[kind]);
      return;
    }
    tick();
    for (let i = 1; i < TICKS[kind]; i++) window.setTimeout(tick, i * 110);
  } catch {
    // Haptics are a nicety; never let them break a tap.
  }
}
