// What a tap feels and sounds like. OS.tsx listens for clicks on the desktop
// and calls feedback(feedbackFor(el)); haptics.ts and sounds.ts do the rest.

import { haptic } from "./haptics";
import { sound } from "./sounds";

export type Feedback =
  | "tap" // buttons, tabs, rows, external links
  | "open" // desktop icons, taskbar tiles, cards: anything that opens a window
  | "close" // window close buttons, Escape
  | "press" // maximise, minimise
  | "boot" // powering on
  | "off" // powering off
  | "success" // contact form sent
  | "error"; // contact form not filled in

export function feedback(kind: Feedback) {
  haptic(kind);
  sound(kind);
}

const KINDS: Feedback[] = ["tap", "open", "close", "press", "boot", "off", "success", "error"];

/** Which feedback a tapped control gets. `data-feedback="…"` overrides. */
export function feedbackFor(el: Element): Feedback {
  const set = (el as HTMLElement).dataset?.feedback as Feedback | undefined;
  if (set && KINDS.includes(set)) return set;
  if (el.matches(".boot")) return "boot";
  if (el.matches(".power")) return el.getAttribute("aria-label") === "Power on" ? "boot" : "off";
  if (el.matches(".wbtn")) return el.getAttribute("aria-label")?.startsWith("Close") ? "close" : "press";
  if (el.matches("button[type=submit]")) {
    const form = (el as HTMLButtonElement).form;
    return !form || form.checkValidity() ? "success" : "error";
  }
  if (el.matches(".ic, .taskbar__tiles .tile, a[href^='/']:not(.crumb)")) return "open";
  return "tap";
}
