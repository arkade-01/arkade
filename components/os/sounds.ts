// Retro UI sounds, synthesised with the Web Audio API: square-wave blips,
// filtered-noise clicks, a CRT power-on thump with a POST beep. No audio
// files, so nothing to license or download.
//
// Browsers only allow sound after a click or key press; every sound here is
// played from one, and the audio context is created on the first.

import type { Feedback } from "./feedback";

/** Overall level: clicks peak around -18 dBFS, power on/off around -12,
    so they sit under the music. */
const VOLUME = 0.5;

let ctx: AudioContext | null = null;
let out: AudioNode | null = null;
let noiseBuf: AudioBuffer | null = null;
let enabled = true;

/** The speaker button turns these off along with the music. */
export function setSoundOn(on: boolean) {
  enabled = on;
}

export function sound(kind: Feedback) {
  if (!enabled || typeof window === "undefined") return;
  try {
    if (!ctx) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      out = chain(ctx, ctx.destination);
    }
    if (ctx.state === "suspended") void ctx.resume();
    schedule(kind, ctx, out!, ctx.currentTime + 0.005);
  } catch {
    // Sounds are a nicety; never let them break a click.
  }
}

/** Master level, through a low-pass so it sounds like a small CRT speaker. */
export function chain(c: BaseAudioContext, dest: AudioNode): AudioNode {
  const gain = c.createGain();
  gain.gain.value = VOLUME;
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 5200;
  gain.connect(lp).connect(dest);
  return gain;
}

type Tone = { f: number; to?: number; at?: number; d: number; v: number; type?: OscillatorType };
type Noise = { at?: number; d: number; v: number; f: number; q?: number; type?: BiquadFilterType };

/** Queues one sound on `c`, starting at time `t`. Exported for testing. */
export function schedule(kind: Feedback, c: BaseAudioContext, dest: AudioNode, t: number) {
  const tone = ({ f, to, at = 0, d, v, type = "square" }: Tone) => {
    const o = c.createOscillator();
    const g = c.createGain();
    const t0 = t + at;
    o.type = type;
    o.frequency.setValueAtTime(f, t0);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + d);
    envelope(g.gain, t0, d, v);
    o.connect(g).connect(dest);
    o.start(t0);
    o.stop(t0 + d + 0.02);
  };
  const noise = ({ at = 0, d, v, f, q = 1, type = "bandpass" }: Noise) => {
    if (!noiseBuf || noiseBuf.sampleRate !== c.sampleRate) {
      noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    const s = c.createBufferSource();
    s.buffer = noiseBuf;
    const fl = c.createBiquadFilter();
    fl.type = type;
    fl.frequency.value = f;
    fl.Q.value = q;
    const g = c.createGain();
    const t0 = t + at;
    envelope(g.gain, t0, d, v);
    s.connect(fl).connect(g).connect(dest);
    s.start(t0, Math.random() * 0.5);
    s.stop(t0 + d + 0.02);
  };
  /** A short mechanical tick, like an old mouse button. */
  const click = (at = 0, v = 0.5) => {
    noise({ at, d: 0.022, v, f: 2600, q: 0.9 });
    tone({ at, f: 1900, d: 0.012, v: v * 0.12 });
  };

  switch (kind) {
    case "tap":
      click();
      break;
    case "open": // click, then a quick rising blip
      click(0, 0.4);
      tone({ at: 0.012, f: 520, to: 1040, d: 0.07, v: 0.09 });
      break;
    case "close": // click, then a falling blip
      click(0, 0.4);
      tone({ at: 0.012, f: 900, to: 340, d: 0.09, v: 0.09 });
      break;
    case "press":
      click(0, 0.4);
      tone({ at: 0.01, f: 700, d: 0.045, v: 0.08 });
      break;
    case "success": // three rising notes: E5, A5, E6
      tone({ f: 659, d: 0.06, v: 0.12 });
      tone({ at: 0.065, f: 880, d: 0.06, v: 0.12 });
      tone({ at: 0.13, f: 1319, d: 0.14, v: 0.12 });
      break;
    case "error": // two low buzzes
      tone({ f: 165, d: 0.11, v: 0.14 });
      tone({ at: 0.16, f: 165, d: 0.14, v: 0.14 });
      break;
    case "boot": // CRT power-on: thump, hum and static, then a POST beep
      tone({ f: 95, to: 38, d: 0.3, v: 0.55, type: "sine" });
      tone({ f: 60, d: 0.75, v: 0.05, type: "sawtooth" });
      noise({ d: 0.55, v: 0.12, f: 4200, q: 0.4, type: "highpass" });
      tone({ at: 0.62, f: 1000, d: 0.11, v: 0.07 });
      break;
    case "off": // CRT power-off: the picture collapsing with a falling zap
      noise({ d: 0.05, v: 0.35, f: 1800, q: 0.8 });
      tone({ f: 1400, to: 50, d: 0.28, v: 0.1, type: "sine" });
      tone({ f: 80, to: 35, d: 0.18, v: 0.35, type: "sine" });
      break;
  }
}

/** 4ms attack, exponential decay to silence over `d` seconds. */
function envelope(p: AudioParam, t0: number, d: number, v: number) {
  p.setValueAtTime(0.0001, t0);
  p.exponentialRampToValueAtTime(v, t0 + 0.004);
  p.exponentialRampToValueAtTime(0.0001, t0 + d);
}
