// All Work content lives here. Add screenshots (put files in /public/work/)
// and case-study text by filling in the optional fields below.

export type ProjectMedia =
  | { kind: "youtube"; id: string; vertical?: boolean; title: string }
  | { kind: "image"; src: string; alt: string };

export type Project = {
  slug: string;
  name: string;
  /** Shown on the card and in the Type row. */
  type: string;
  summary: string;
  live: string;
  role: string;
  /** Card thumbnail, e.g. "/work/arkpay.png". Falls back to a title card. */
  screenshot?: string;
  /** Media slot on the project page (demo video or screenshot). */
  media?: ProjectMedia;
  /** Paragraphs for "The problem". */
  problem?: string[];
  /** Paragraphs for "What I built". */
  built?: string[];
};

const ROLE = "Backend engineering";

export const projects: Project[] = [
  {
    slug: "arkpay",
    name: "ArkPay",
    type: "Payments",
    live: "https://ark-pay.vercel.app/",
    role: ROLE,
    summary:
      "Built a payment gateway backend that handles crypto-to-fiat conversion and transaction settlement. Designed the API layer so merchants can accept crypto and receive fiat reliably, with clear settlement flows.",
  },
  {
    slug: "refuel-bot",
    name: "Refuel Bot",
    type: "Telegram bot",
    live: "https://t.me/RefuelPreciumbot",
    role: ROLE,
    summary:
      "Developed a Telegram bot that delivers real-time bridge quotes by aggregating data via API and WebSocket streams. Lets users get fast, accurate cross-chain quotes without manually checking multiple sources.",
    media: { kind: "youtube", id: "W4XeV8I2TH0", vertical: true, title: "Refuel Bot demo" },
  },
  {
    slug: "wayfinder",
    name: "Wayfinder",
    type: "NestJS API",
    live: "https://wayfinder.fun",
    role: ROLE,
    summary:
      "Created a NestJS API that aggregates on-chain data to trace wallet identities, bridge activity, and exit paths. Gives teams a single endpoint to understand wallet behavior and movement across chains.",
  },
  {
    slug: "zakatchain",
    name: "ZakatChain",
    type: "Donations",
    live: "https://zakatchain.io",
    role: ROLE,
    summary:
      "Developed the donation-payments backend for a full-stack app focused on transparent on-chain giving. Ensures donations are calculated, processed, and recorded clearly end-to-end.",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const nextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};

/** "https://ark-pay.vercel.app/" -> "ark-pay.vercel.app" */
export const hostOf = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
