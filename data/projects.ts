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
    slug: "solrecovery",
    name: "solrecovery",
    type: "On-chain recovery",
    live: "https://solrecovery.lol",
    role: "Founder, sole engineer",
    summary:
      "A non-custodial tool that finds SOL stranded in Solana token mint accounts and helps its owners withdraw it. 140+ SOL recovered so far.",
    problem: [
      "People send SOL to token mint addresses by mistake. For years it sat there above the rent-exempt minimum with no way to move it. Solana's withdraw_excess_lamports instruction (SIMD-0266) made it recoverable, but only if the right key signs.",
      "That leaves two hard questions for every mint: how much is really recoverable, and who can still sign for it?",
    ],
    built: [
      "A data pipeline that processes large batches of mint addresses, using Dune SQL over Solana account activity to find the ones holding excess SOL.",
      "A classifier that sorts each mint into three groups: the mint authority is still live, the authority is revoked but the original mint keypair can sign, or the address is a program-derived dead end. It handles cases like mints that are their own authority and bridge-owned addresses, so people aren't promised SOL nobody can move.",
      "The recovery app, built with Next.js and Redis. It checks a mint's authority, builds the withdrawal and has the owner sign in their own browser. Keys never reach a server, and the payout and fee split settle in one transaction.",
    ],
  },
  {
    slug: "roomz",
    name: "Roomz",
    type: "Real-time platform",
    live: "https://roomz.vip",
    role: "Lead backend developer",
    summary:
      "The full backend for a creator platform with live raffles, real-time bidding and payments. 42 endpoints, sub-300ms responses, up to 300 concurrent users.",
    problem: [
      "In a live raffle or auction, everyone in the room has to see the same state at the same moment. Reading the database on every bid is too slow, and money is moving at the same time.",
    ],
    built: [
      "I designed and built the whole backend in NestJS and MongoDB: 42 REST endpoints across six areas, including wallet login, raffle draws, live bidding, voting and payments in both fiat and crypto.",
      "Redis pub/sub and in-memory state push raffle and bid events to every connected client, so the current bid is served without a database read each time.",
      "Query and architecture work cut API response time by 65%. Payments run through Paystack, including handling for refunds that are still pending.",
    ],
  },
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
