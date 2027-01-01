// CV content, shown in the CV window at /resume.
// Keep in step with public/Noah_Biliamin_CV.pdf.

type OpenSource = { title: string; text: string; link?: { label: string; url: string } };

export const resume = {
  name: "Noah Biliamin",
  email: "noabiliaminfirst@gmail.com",
  pdf: "/Noah_Biliamin_CV.pdf",
  links: [
    { name: "LinkedIn", url: "https://linkedin.com/in/Noahbiliamin15" },
    { name: "GitHub", url: "https://github.com/arkade-01" },
  ],
  summary: "Backend engineer with 4+ years of experience, including freelance work, building TypeScript and Node.js APIs, real-time systems, payment products and on-chain data tools. Designed and built the entire Roomz backend, cutting API response time by 65%. Founder of solrecovery.lol, a live Solana product that has recovered 140+ SOL for users.",
  skills: [
    {
      k: "Languages",
      v: "TypeScript, JavaScript, Python, SQL, Solidity"
    },
    {
      k: "Backend & APIs",
      v: "Node.js, NestJS, Express, REST API design, WebSockets, Prisma"
    },
    {
      k: "Data",
      v: "PostgreSQL, MongoDB, MySQL, Redis (pub/sub, in-memory state), Dune SQL"
    },
    {
      k: "Web3 & payments",
      v: "Solana Web3.js, Alchemy, Helius, Paystack, fiat and crypto payments"
    },
    {
      k: "Infrastructure",
      v: "Docker, AWS EC2, Nginx, PM2, GitHub Actions CI/CD, logging and monitoring"
    },
    {
      k: "Agent tooling",
      v: "MCP servers (Streamable HTTP), tool design for LLM agents, agent skills"
    },
    {
      k: "Frontend",
      v: "React, Next.js"
    }
  ],
  experience: [
    {
      role: "Lead Backend Developer",
      org: "Roomz",
      when: "Apr 2025 – Present",
      points: [
        "Own the backend end to end: designed and built it from scratch on NestJS and MongoDB for real-time raffles, live bidding and live meetings, supporting up to 300 concurrent users.",
        "Engineered 42 REST endpoints across 6 feature domains, cutting API response time by 65% to under 300ms.",
        "Used Redis pub/sub and in-memory state to drive concurrent bidding and draws without hitting the database on every read.",
        "Integrated Paystack payments, including handling of refund-pending transactions."
      ]
    },
    {
      role: "Founder & Engineer",
      org: "solrecovery.lol",
      when: "2026 – Present",
      points: [
        "Designed, built and operate a non-custodial Solana recovery service: Next.js app, Redis-backed backend and transaction pipeline. Recovered 140+ SOL for users within about 2 months of launch.",
        "Built the data pipeline that finds recoverable SOL, using Dune SQL and large batches of token mint addresses, and a classifier that determines who can still sign for each one.",
        "Migrated the RPC provider from Helius to Alchemy in production."
      ]
    },
    {
      role: "Junior Backend Developer",
      org: "TagoCash (US, remote)",
      when: "May 2026 – Nov 2026",
      points: [
        "Built and shipped features and fixes on a NestJS/Prisma/PostgreSQL backend for a cross-border digital wallet that handles user funds: instant transfers, QR payments and cash deposits across US, European and African rails.",
        "Wrote automated tests, added logging and monitoring, and shipped through PR-based code review with the lead engineer."
      ]
    },
    {
      role: "Freelance Software Engineer",
      org: "Multiple Clients",
      when: "May 2021 – Present",
      points: [
        "Delivered 20+ client projects end to end, covering REST APIs, real-time socket servers, authentication, and fiat and crypto payment integrations on PostgreSQL/MongoDB."
      ]
    },
    {
      role: "Blockchain Developer",
      org: "Daffle",
      when: "Jul 2024 – Feb 2025",
      points: [
        "Designed and deployed smart contracts for verifiable raffles, with security review before deployment."
      ]
    },
    {
      role: "Backend Developer Intern",
      org: "LEBICED Technologies",
      when: "Jul 2024 – Sep 2024",
      points: [
        "Built and documented 20+ REST endpoints using Node.js, Express and PostgreSQL, with Postman documentation that streamlined frontend integration."
      ]
    },
    {
      role: "Developer",
      org: "Precium Labs",
      when: "Jun 2024",
      points: [
        "Built Refuel Bot, a Telegram bridging service with 300+ active users, combining real-time REST and WebSocket data from third-party providers behind one interface."
      ]
    }
  ],
  openSource: [
    {
      title: "Birdeye MCP server",
      text: "Built and deployed a TypeScript MCP server giving AI agents 22 tools for prices, trades, token security and discovery across 11 chains. Moved it from stdio to Streamable HTTP for hosted use, and documented setup for Cursor, VS Code, Claude Desktop and agent SDKs.",
      link: {
        label: "github.com/arkade-01/birdeye_mcp",
        url: "https://github.com/arkade-01/birdeye_mcp"
      }
    },
    {
      title: "Mayan Finance / wormhole-sdk-route",
      text: "Fixed a missing RouteTransferRequest in the SDK that broke cross-chain swap execution. Merged by the core team.",
      link: {
        label: "PR #38",
        url: "https://github.com/mayan-finance/wormhole-sdk-route/pull/38"
      }
    },
    {
      title: "FHEVM agent skill",
      text: "Wrote machine-readable documentation that teaches coding agents to write confidential smart contracts on the Zama Protocol, for a Zama bounty."
    }
  ] as OpenSource[],
  hackathons: [
    {
      name: "Ophir In-House Hackathon",
      text: "Led a team to build Horizon, a portfolio tracker combining data from over 30 chains."
    },
    {
      name: "Encode Club Gizathon",
      text: "Led a team to build an automated vault that invests and collects profits from recommended vaults with the Giza SDK."
    }
  ],
  education: [
    {
      name: "Bowen University",
      text: "BSc Computer Science (2021 – 2025)"
    },
    {
      name: "ARKPAY: Borderless Payments Using Blockchain Technology",
      text: "Procedia Computer Science (Elsevier), 2026. Co-author (third of six)."
    }
  ],
  speaking: [
    {
      name: "Solana AllStars",
      when: "May 2025",
      text: "Introduced 250 attendees to Web3 fundamentals and ecosystem opportunities."
    },
    {
      name: "Polygon Campus Tour",
      when: "May 2024",
      text: "Spoke to 200 students and developers about careers in Web3."
    }
  ],
  /** A slug from data/projects.ts links to its Work page; projects that
      aren't in Work link straight to their live site. */
  projects: [
    "solrecovery",
    "roomz",
    { name: "Prediction Arena", type: "Monad", live: "https://prediction-arena-monad.onrender.com" },
    "refuel-bot",
    "arkpay",
    { name: "Forge", type: "Multi-chain API", live: "https://f0rge.vercel.app/" },
    "zakatchain",
  ] as (string | { name: string; type: string; live: string })[],
};
