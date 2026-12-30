// Everything written on the site lives here. Edit this file to update the portfolio.

export const me = {
  name: "Ehtesham Ali",
  role: "Software engineer",
  place: "Rawalpindi, Pakistan",
  status: "Available for new roles",
  intro:
    "I build web products, mobile apps, AI agents and healthcare integrations. I also run two products of my own, live on the internet right now.",
  email: "ehtesham7643@gmail.com",
  // Portrait used on the badge and the skill map. `zoom` is how much of the width the badge shows,
  // `top` is where its crop starts (both are fractions of the picture).
  photo: {
    src: "/variant.webp",
    thumb: "/variant-thumb.webp",
    poster: "/badge-poster.webp",
    posterSmall: "/badge-poster-280.webp",
    zoom: 0.8,
    top: 0.07,
  },
  github: "https://github.com/Ehteshamali-889",
  linkedin: "https://www.linkedin.com/in/ehtesham-ali-47408137a/",
};

export type Target = { id: string; name: string; note: string; href: string; live?: boolean };
export const targets: Target[] = [
  { id: "kws", name: "KnowWhatSell", note: "My product launch directory", href: "#knowwhatsell", live: true },
  { id: "ugc", name: "Hijabi UGC", note: "My reaction-video SaaS", href: "#hijabiugc", live: true },
  { id: "techuni", name: "TechUni apps", note: "White-label iOS and Android", href: "#work" },
  { id: "mirth", name: "Mirth Connect rebuild", note: "HL7 integration engine", href: "#work" },
  { id: "agent", name: "Interop Assistant", note: "Agent for live servers", href: "#work" },
  { id: "voice", name: "AI Voice Agents", note: "Real-time voice calls", href: "#builds" },
];

export type Channel = { id: string; label: string; targets: string[]; proof: string };
export const channels: Channel[] = [
  {
    id: "web",
    label: "Web products",
    targets: ["kws", "ugc", "techuni"],
    proof: "Next.js, React and NestJS, from the first screen to payments and admin panels.",
  },
  {
    id: "mobile",
    label: "Mobile apps",
    targets: ["techuni"],
    proof: "React Native apps released to Google Play and the App Store, rebranded per client.",
  },
  {
    id: "ai",
    label: "AI agents",
    targets: ["agent", "voice"],
    proof: "LangChain and LangGraph agents with tool calls, and a person approving risky actions.",
  },
  {
    id: "health",
    label: "Healthcare integration",
    targets: ["mirth", "agent"],
    proof: "HL7 parsing, validation, transformation and routing between clinical systems.",
  },
  {
    id: "speed",
    label: "Speed and data",
    targets: ["kws", "mirth"],
    proof: "Cut KnowWhatSell's largest paint from 1.2 s to 0.4 s by fixing queries and delivery.",
  },
];

export const products = [
  {
    id: "knowwhatsell",
    name: "KnowWhatSell",
    url: "https://knowwhatsell.com",
    shot: "/knowwhatsell.jpg",
    line: "A launch directory where independent makers list products and find users.",
    body: "I founded and run it. It has real users and real launches: sign-in, upvotes, comments, maker pages, scheduled launches, paid plans and ads, plus a separate admin app for moderation and payments.",
    facts: [
      ["111", "products listed, December 2026"],
      ["1.2 s → 0.4 s", "largest contentful paint"],
      ["100", "Lighthouse performance score"],
    ],
    stack: "Next.js, Cloudflare Workers, Turso, Workers KV, Whop",
  },
  {
    id: "hijabiugc",
    name: "Hijabi UGC",
    url: "https://hijabiugc.uk",
    shot: "/hijabiugc.jpg",
    line: "Type a topic or paste a website, and get three days of short reaction videos.",
    body: "My own SaaS. Each plan has a hook, an AI-generated creator, a reaction and music, rendered to a vertical MP4 with a caption and hashtags ready to post.",
    facts: [
      ["3", "videos in each plan"],
      ["6", "AI-generated creators"],
      ["9:16", "MP4 export, ready to post"],
    ],
    stack: "Next.js, React, Canvas and MediaRecorder, Cloudflare Workers, Turso",
  },
];

export const work = [
  {
    company: "Insight Technology",
    title: "Senior Software Engineer",
    dates: "Jan 2026 to Nov 2026",
    points: [
      "Led the rebuild of Mirth Connect, a healthcare integration engine, in Electron.",
      "Built an AI agent that works on live integration servers, with operator approval before any change.",
      "One of the two most active engineers on TechUni, a multi-tenant SaaS with white-label mobile apps.",
    ],
    links: [
      [
        "TechUni student app, Android",
        "https://play.google.com/store/apps/details?id=com.zarnab.student.app",
      ],
      ["TechUni student app, iOS", "https://apps.apple.com/app/id6797162635"],
      ["TechUni staff app, Android", "https://play.google.com/store/apps/details?id=com.zarnab.staff.app"],
    ],
  },
  {
    company: "MDT Solutions",
    title: "Software Engineer",
    dates: "Mar 2025 to Dec 2025",
    points: [
      "Delivered a Laravel point-of-sale system with card payments and reporting dashboards.",
      "Built an email warm-up SaaS used by international clients.",
      "Built NestJS and Next.js platforms that sync third-party APIs in near real time.",
    ],
    links: [],
  },
  {
    company: "Kualitatem, Signum Concepts and MCP Insight",
    title: "Software Engineer",
    dates: "Feb 2023 to Feb 2025",
    points: [
      "Built a multi-role e-commerce and logistics platform with role-based access.",
      "Built fraud-monitoring dashboards over large datasets with Elasticsearch.",
      "Moved slow report generation to RabbitMQ background jobs.",
    ],
    links: [],
  },
  {
    company: "Freelance",
    title: "Full-Stack Developer",
    dates: "2020 to 2023",
    points: ["Delivered web and e-commerce projects for clients, from requirements to hosting."],
    links: [],
  },
];

export const builds = [
  {
    name: "AI Helpdesk Agent",
    text: "Support agent that calls tools and searches documents, with an evaluation suite.",
    stack: "Node.js, PostgreSQL, pgvector, LangGraph",
    url: "https://github.com/Ehteshamali-889/ai-helpdesk-agent",
  },
  {
    name: "AI Voice Agents",
    text: "Voice calls with speech-to-text, function tools and hand-off between agents.",
    stack: "Python, LiveKit Agents, Next.js",
    url: "https://github.com/Ehteshamali-889/ai-voice-agents",
  },
  {
    name: "SpaSoft Cloud",
    text: "Multi-tenant booking with permission checks, an audit log and safe double-booking protection.",
    stack: "C#, ASP.NET Core, SQL Server",
    url: "https://github.com/Ehteshamali-889/SpaSoftCloud",
  },
  {
    name: "Model Serving and Observability",
    text: "A pretrained image model behind an API, with Kubernetes manifests and monitoring.",
    stack: "FastAPI, Docker, Prometheus, Grafana",
    url: "https://github.com/ehteshamali-dev-1142/fastapi-sd-turbo-k8s-observability",
  },
  {
    name: "AI Job Scraper",
    text: "Collects job posts, extracts the fields with language models and removes duplicates.",
    stack: "TypeScript, Hono, Next.js, Playwright",
    url: "",
  },
  {
    name: "Services Marketplace",
    text: "Two-sided marketplace with live tracking, chat and payments, on web and mobile.",
    stack: "Node.js, MongoDB, React Native, Socket.IO",
    url: "",
  },
];

export const toolbox = [
  ["Front end", "React, Next.js, TypeScript, Redux Toolkit, Tailwind CSS"],
  ["Back end", "Node.js, NestJS, Laravel, ASP.NET Core, FastAPI, RabbitMQ"],
  ["Mobile", "React Native, Expo, App Store and Google Play releases"],
  ["Data", "PostgreSQL, MySQL, SQL Server, MongoDB, Redis, Elasticsearch"],
  ["AI", "LLM APIs, LangChain, LangGraph, RAG, AI agents"],
  ["Cloud and quality", "Cloudflare, AWS, Docker, GitHub Actions, Jest, Playwright"],
];
