export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: IconName;
  headline: string;
  summary: string; // direct 40–60 word answer — what AI engines quote
  deliverables: string[];
  useCases: string[];
  stack: string[];
  faqs: { q: string; a: string }[];
};

export type IconName =
  | "globe" | "layers" | "spark" | "phone" | "pen" | "bolt" | "wrench" | "cloud" | "cart" | "chart";

export const services: Service[] = [
  {
    slug: "website-development",
    title: "Website Development",
    short: "Fast, search-ready marketing sites and company websites.",
    icon: "globe",
    headline: "Websites that load instantly, rank well and convert visitors.",
    summary:
      "BuiltByMinds designs and develops custom websites in Next.js and modern frameworks — company sites, landing pages, portfolios and content hubs. Every build ships with technical SEO, structured data, Core Web Vitals tuning and a CMS your team can edit, so the site is fast, findable and easy to update.",
    deliverables: [
      "Custom design — no recycled templates",
      "Next.js / Astro build with 90+ Lighthouse scores",
      "Technical SEO, schema markup and sitemap",
      "Headless CMS (Sanity, Payload, Strapi or WordPress)",
      "Analytics, forms and CRM integration",
      "Deployment on Cloudflare, Vercel or your cloud",
    ],
    useCases: ["Company & brand websites", "Product landing pages", "Multilingual sites", "Blogs & content hubs", "Website redesigns"],
    stack: ["Next.js", "React", "Tailwind CSS", "Astro", "Sanity", "Cloudflare"],
    faqs: [
      { q: "How long does a website take to build?", a: "A focused marketing site usually takes 2–4 weeks from approved design to launch. Larger sites with many templates, integrations or languages take 5–10 weeks. You get a fixed timeline after the scoping call." },
      { q: "Can you redesign my existing website without losing SEO?", a: "Yes. We map every existing URL, keep or 301-redirect them, carry over metadata and structured data, and benchmark rankings before and after launch so traffic is protected." },
      { q: "Will I be able to edit the website myself?", a: "Yes. We connect a CMS so your team can edit pages, blog posts and images without touching code." },
    ],
  },
  {
    slug: "web-app-saas-development",
    title: "Web Apps & SaaS",
    short: "Dashboards, portals, marketplaces and SaaS products.",
    icon: "layers",
    headline: "Production-grade web apps and SaaS, from MVP to scale.",
    summary:
      "We build custom web applications and SaaS platforms end to end: product scoping, UX, front end, back end, database, authentication, payments, admin panels and deployment. Start with a lean MVP to validate demand, then scale the same codebase with multi-tenancy, roles, billing and analytics.",
    deliverables: [
      "Product scoping & technical architecture",
      "MVP in weeks, not quarters",
      "Auth, roles, teams and multi-tenancy",
      "Stripe / Razorpay subscriptions and billing",
      "Admin panel, analytics and audit logs",
      "Automated tests, CI/CD and monitoring",
    ],
    useCases: ["SaaS MVPs", "Customer & partner portals", "Internal tools & dashboards", "Marketplaces", "Booking & scheduling platforms"],
    stack: ["Next.js", "TypeScript", "Node.js", "Python", "PostgreSQL", "Supabase", "Stripe"],
    faqs: [
      { q: "How fast can you build a SaaS MVP?", a: "Most MVPs with auth, a core workflow, billing and an admin panel launch in 6–10 weeks. We cut scope to the smallest version that proves the idea, then iterate on real user feedback." },
      { q: "Who owns the code?", a: "You do. Full source code, repositories, infrastructure accounts and IP transfer to you." },
      { q: "Can you take over an app another team started?", a: "Yes — we start with a code audit, report what to keep, fix and rewrite, then continue development." },
    ],
  },
  {
    slug: "ai-product-development",
    title: "AI Products & Agents",
    short: "LLM apps, AI agents, copilots, RAG and automation.",
    icon: "spark",
    headline: "AI products that do real work — not demos.",
    summary:
      "BuiltByMinds builds AI products on top of models such as Claude, GPT and Gemini, plus open-source LLMs: AI agents, chatbots trained on your data (RAG), document processing, voice agents and AI features inside existing software. We focus on evaluation, guardrails, cost control and measurable business outcomes.",
    deliverables: [
      "AI use-case discovery & feasibility",
      "AI agents with tool use and human approval",
      "RAG chatbots over your docs and data",
      "Document, email and invoice extraction",
      "Voice agents and WhatsApp AI assistants",
      "Evals, guardrails, monitoring and cost tracking",
    ],
    useCases: ["Customer-support AI agents", "Sales & lead qualification bots", "Internal knowledge assistants", "AI features in your SaaS", "Workflow automation with LLMs"],
    stack: ["Claude", "OpenAI", "Gemini", "LangGraph", "Vercel AI SDK", "pgvector", "Python"],
    faqs: [
      { q: "What is an AI agent?", a: "An AI agent is software that uses a language model to plan steps and call tools — your CRM, email, database or APIs — to complete a task, not just answer a question. Good agents include approval steps, logging and limits." },
      { q: "Can AI be trained on my company data?", a: "Usually we don't retrain a model. We use retrieval-augmented generation (RAG): your documents are indexed securely and the model answers using only the relevant passages, with citations." },
      { q: "Is my data safe with AI tools?", a: "We use enterprise API tiers that don't train on your data, keep data in your own cloud where required, redact sensitive fields and log every AI action." },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile Apps",
    short: "iOS and Android apps with React Native and Flutter.",
    icon: "phone",
    headline: "Cross-platform mobile apps people keep on their home screen.",
    summary:
      "We design and build iOS and Android apps with React Native or Flutter from one codebase, including the backend, push notifications, payments, offline support and app-store submission. You get native-feeling apps faster and at lower cost than building two separate apps.",
    deliverables: ["iOS + Android from one codebase", "Backend & API development", "Push notifications & deep links", "In-app payments and subscriptions", "Offline-first data sync", "App Store & Play Store launch"],
    useCases: ["Consumer apps", "Companion apps for SaaS", "Field-team & delivery apps", "Booking and e-commerce apps", "Community & creator apps"],
    stack: ["React Native", "Expo", "Flutter", "Firebase", "Supabase", "Node.js"],
    faqs: [
      { q: "React Native or Flutter — which is better?", a: "Both are excellent. We pick React Native when you already have a React/TypeScript web app to share code with, and Flutter when pixel-perfect custom UI is the priority." },
      { q: "Do you publish the app to the stores?", a: "Yes. We handle store listings, screenshots, review guidelines and submission, under your developer accounts." },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX & Product Design",
    short: "Research, UX flows, UI systems and prototypes.",
    icon: "pen",
    headline: "Design that makes complex products feel obvious.",
    summary:
      "Our product designers turn ideas into clear user flows, clickable Figma prototypes and complete design systems. We design for real users and real constraints, so what you approve is exactly what engineers build — no gap between mockup and product.",
    deliverables: ["User research & journey mapping", "Wireframes and user flows", "High-fidelity UI in Figma", "Clickable prototypes", "Design systems & component libraries", "Usability testing"],
    useCases: ["New product design", "UX audits & redesigns", "Design systems", "Investor-ready prototypes"],
    stack: ["Figma", "FigJam", "Framer", "Storybook"],
    faqs: [
      { q: "Can I hire you for design only?", a: "Yes. Many clients start with a design sprint and a clickable prototype, then decide whether we build it." },
    ],
  },
  {
    slug: "automation-integrations",
    title: "Automation & Integrations",
    short: "Connect your tools and remove manual work.",
    icon: "bolt",
    headline: "Stop copy-pasting between tools.",
    summary:
      "We automate repetitive business work by connecting your CRM, ERP, payments, email, WhatsApp, spreadsheets and internal tools through APIs, webhooks and AI. From simple Zapier and n8n flows to custom integration services, every automation is logged, monitored and easy to change.",
    deliverables: ["Process mapping & ROI estimate", "API & webhook integrations", "CRM, ERP and payment syncs", "WhatsApp & email automation", "n8n / Zapier / custom workers", "Alerts, retries and audit logs"],
    useCases: ["Lead routing & CRM hygiene", "Invoice and order processing", "Reporting pipelines", "WhatsApp notifications", "HR & onboarding workflows"],
    stack: ["n8n", "Zapier", "Make", "Cloudflare Workers", "Node.js", "Python"],
    faqs: [
      { q: "Which tools can you integrate?", a: "Anything with an API or webhook — Salesforce, HubSpot, Zoho, Shopify, Stripe, Razorpay, Google Workspace, Slack, WhatsApp Business, Tally and more." },
    ],
  },
  {
    slug: "app-improvement-modernization",
    title: "Upgrades, Fixes & Modernization",
    short: "Improve, speed up, secure or rebuild what you already have.",
    icon: "wrench",
    headline: "Already have a product? We'll make it better.",
    summary:
      "You don't have to start over. BuiltByMinds audits existing websites and apps, then fixes bugs, improves speed and SEO, upgrades outdated frameworks, hardens security, redesigns the UX and adds new features — or migrates legacy systems to a modern stack step by step without downtime.",
    deliverables: ["Code, performance & security audit", "Bug fixing and stabilization", "Speed & Core Web Vitals optimization", "Framework / dependency upgrades", "Legacy-to-modern migration", "New features on existing code"],
    useCases: ["Slow or broken websites", "Apps left by a previous agency", "PHP / jQuery to Next.js migrations", "Adding AI to an existing product", "Scaling for more users"],
    stack: ["Next.js", "React", "Node.js", "Laravel", "WordPress", "PostgreSQL"],
    faqs: [
      { q: "Do you work on code written by someone else?", a: "Yes, it's a big part of what we do. We begin with a paid or free mini-audit so you know exactly what state the code is in before committing." },
      { q: "Can you make my website faster?", a: "Usually by a lot. Image optimization, caching, code splitting, removing heavy plugins and moving to edge hosting typically cut load times dramatically." },
    ],
  },
  {
    slug: "cloud-devops",
    title: "Cloud, DevOps & Support",
    short: "Hosting, CI/CD, monitoring and ongoing maintenance.",
    icon: "cloud",
    headline: "Infrastructure that stays up and stays cheap.",
    summary:
      "We set up and run reliable infrastructure on Cloudflare, AWS, Google Cloud and Vercel — CI/CD pipelines, environments, backups, monitoring and security — and offer monthly maintenance plans so your product keeps improving after launch.",
    deliverables: ["Cloud architecture & cost review", "CI/CD pipelines", "Staging & production environments", "Monitoring, alerts and uptime", "Backups & disaster recovery", "Monthly maintenance retainers"],
    useCases: ["Moving to Cloudflare or AWS", "Cutting cloud bills", "Post-launch support", "Security hardening"],
    stack: ["Cloudflare", "AWS", "GCP", "Vercel", "Docker", "GitHub Actions"],
    faqs: [
      { q: "Do you offer support after launch?", a: "Yes. Every project includes a free warranty period, then optional monthly plans for maintenance, monitoring and continued feature work." },
    ],
  },
];

export const industries = [
  { title: "Startups & Founders", text: "MVPs, investor demos and v1 products built lean and ready to scale.", icon: "spark" as IconName },
  { title: "E-commerce & D2C", text: "Shopify and headless storefronts, custom checkouts, inventory and WhatsApp commerce.", icon: "cart" as IconName },
  { title: "SaaS Companies", text: "Extra engineering capacity, AI features, redesigns and performance work.", icon: "layers" as IconName },
  { title: "Healthcare & Clinics", text: "Booking systems, patient portals and secure records workflows.", icon: "chart" as IconName },
  { title: "Education & Coaching", text: "Learning platforms, course portals, cohort tools and AI tutors.", icon: "pen" as IconName },
  { title: "Real Estate", text: "Listing portals, CRM integrations and lead-qualification AI.", icon: "globe" as IconName },
  { title: "Finance & Fintech", text: "Dashboards, onboarding/KYC flows, reporting and automation.", icon: "chart" as IconName },
  { title: "Agencies", text: "White-label development partner for your design and marketing clients.", icon: "wrench" as IconName },
  { title: "Manufacturing & Logistics", text: "Ops dashboards, tracking apps and ERP integrations.", icon: "bolt" as IconName },
];

export const process = [
  { step: "01", title: "Discover", time: "Free · 30–60 min", text: "We learn your goals, users and constraints on a call. You share an idea, a doc, a sketch or an existing product — anything works." },
  { step: "02", title: "Scope & Plan", time: "2–5 days", text: "You receive a written proposal: features, tech stack, milestones, timeline and a fixed or capped price. No surprises later." },
  { step: "03", title: "Design", time: "1–3 weeks", text: "Flows, wireframes and high-fidelity UI in Figma. You click through a prototype before a line of production code is written." },
  { step: "04", title: "Build", time: "Weekly sprints", text: "We ship in short sprints with a live staging link, weekly demos and a shared channel so you always see real progress." },
  { step: "05", title: "Launch", time: "Go-live", text: "QA, performance and SEO checks, security review, analytics, then deployment to production — on Cloudflare or your cloud." },
  { step: "06", title: "Grow", time: "Ongoing", text: "Warranty, monitoring and a monthly plan to improve, add features and scale as your users grow." },
];

export const engagement = [
  {
    name: "Fixed-Scope Project",
    best: "Websites, MVPs and well-defined builds",
    points: ["Fixed price and timeline", "Milestone-based payments", "Design + development + launch", "Free post-launch warranty"],
    cta: "Get a fixed quote",
    featured: false,
  },
  {
    name: "Dedicated Product Team",
    best: "Startups and companies building continuously",
    points: ["Designer + engineers + PM", "Monthly billing, flexible size", "Weekly sprints and demos", "Scale up or down anytime"],
    cta: "Build my team",
    featured: true,
  },
  {
    name: "Care & Improvement Plan",
    best: "Existing websites and apps",
    points: ["Bug fixes and updates", "Performance & security upkeep", "Monthly hours for new features", "Monitoring and backups"],
    cta: "Improve my product",
    featured: false,
  },
];

export const stack = [
  "Next.js", "React", "TypeScript", "Node.js", "Python", "React Native", "Flutter", "Tailwind CSS",
  "PostgreSQL", "Supabase", "Firebase", "Cloudflare", "AWS", "Stripe", "Razorpay", "Claude", "OpenAI",
  "Gemini", "LangGraph", "Figma", "Shopify", "n8n", "Docker", "Vercel",
];

export const faqs = [
  { q: "What does BuiltByMinds do?", a: "BuiltByMinds is a software studio that designs and builds custom websites, web apps, SaaS platforms, mobile apps and AI products. We build from scratch and also improve, fix and modernize existing software." },
  { q: "Can you build any type of project?", a: "If it's software, very likely yes — websites, e-commerce, SaaS, marketplaces, mobile apps, AI agents, chatbots, automations, dashboards and internal tools. If something is outside our expertise, we'll say so on the first call." },
  { q: "Do you only build new projects, or can you improve my existing one?", a: "Both. Improving existing products is a core part of what we do: fixing bugs, speeding them up, redesigning, upgrading old code, adding AI features or migrating to a modern stack." },
  { q: "How much does a project cost?", a: "It depends on scope. Small websites cost far less than a SaaS platform or AI agent. After a free scoping call we send a written proposal with a fixed price or a capped budget, broken down by milestone." },
  { q: "How long does it take?", a: "Typical ranges: websites 2–4 weeks, MVPs 6–10 weeks, larger platforms 3–6 months. You get a timeline with milestones in the proposal." },
  { q: "Do you work with international clients?", a: "Yes. We're based in India and work with clients worldwide, with overlapping hours for US, UK, Europe, Middle East and Australia time zones." },
  { q: "Who owns the code and design?", a: "You do. All source code, designs, accounts and intellectual property are transferred to you. We can sign an NDA before you share details." },
  { q: "What technologies do you use?", a: "Mostly Next.js, React, TypeScript, Node.js, Python, React Native, Flutter, PostgreSQL, Supabase and Cloudflare, plus AI models such as Claude, GPT and Gemini. We pick tools for your goals, not our habits." },
  { q: "How do I start a project?", a: "Send a short brief through the contact page or email us. We reply within one business day to book a free discovery call." },
];

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readMins: number;
  tag: string;
  tldr: string;
  sections: { h: string; p: string[]; list?: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "how-to-scope-a-software-project",
    title: "How to Scope a Software Project Before You Hire Anyone",
    description: "A practical checklist to turn an idea into a clear brief — so quotes are accurate, timelines are realistic and nothing important is forgotten.",
    date: "2026-12-01",
    readMins: 6,
    tag: "Planning",
    tldr: "A good brief names the problem, the users, the must-have features, the integrations, the deadline and the budget range. Cut everything else into a 'later' list — that's how MVPs ship on time.",
    sections: [
      { h: "Start with the problem, not the features", p: ["Write two sentences: who has the problem, and what they do today instead. Features become obvious once the problem is concrete. A brief that starts with 'an app like Uber but for…' usually hides the real requirement."] },
      { h: "List your users and their single most important job", p: ["Most products have two to four user types — for example customers, staff and admins. For each, write the one thing they must be able to do on day one."] },
      { h: "Split features into Must, Should and Later", p: ["Be ruthless. The Must list is the smallest version someone would pay for or use daily. Everything else waits for real user feedback."], list: ["Must: required to launch", "Should: valuable, can follow within weeks", "Later: nice ideas to validate first"] },
      { h: "Name every integration", p: ["Payments, CRM, email, WhatsApp, accounting, maps, AI models — integrations are where estimates go wrong. List each one and whether you already have an account."] },
      { h: "Share a budget range and a real deadline", p: ["A range lets a studio propose the best solution for your money instead of guessing. A deadline tied to an event — a launch, a fundraise, a season — helps prioritise scope."] },
      { h: "What to expect back", p: ["A good partner replies with questions, then a written proposal: scope, milestones, timeline, price and assumptions. If a quote arrives without questions, be careful."] },
    ],
  },
  {
    slug: "build-an-ai-agent-for-your-business",
    title: "Building an AI Agent for Your Business: What Actually Works",
    description: "Where AI agents deliver real ROI today, how they are built, and the guardrails that keep them safe in production.",
    date: "2026-11-20",
    readMins: 7,
    tag: "AI",
    tldr: "Start with one narrow, high-volume task, give the agent a small set of tools, keep a human approval step for risky actions, and measure accuracy with evals before scaling.",
    sections: [
      { h: "What an AI agent is", p: ["An AI agent combines a language model with tools — APIs, databases, email, your CRM — so it can take actions, not just reply. The model decides which step to take next; your code decides what it is allowed to do."] },
      { h: "Where agents pay off first", p: ["The best first projects are repetitive, text-heavy and already documented."], list: ["Answering and triaging support tickets", "Qualifying inbound leads on web or WhatsApp", "Extracting data from invoices, forms and emails", "Drafting replies and reports for human review", "Searching internal knowledge with citations"] },
      { h: "How we build them", p: ["We map the workflow, connect the minimum set of tools, add retrieval over your documents when needed, and wrap everything in logging. Every action is traceable: what the agent saw, what it decided and why."] },
      { h: "Guardrails that matter", p: ["Production agents need limits: allow-listed tools, human approval for money or customer-facing actions, PII redaction, spending caps and fallbacks to a person when confidence is low."] },
      { h: "Measure before you scale", p: ["Build a test set of real examples and score the agent on it after every change. Evals turn 'it seems good' into a number you can improve and defend."] },
    ],
  },
  {
    slug: "rebuild-or-improve-existing-app",
    title: "Rebuild or Improve? How to Decide What to Do With Your Existing App",
    description: "A clear framework for choosing between fixing, refactoring and rebuilding an existing website or application.",
    date: "2026-11-08",
    readMins: 5,
    tag: "Modernization",
    tldr: "Improve when the core works and problems are local. Refactor gradually when the code is messy but the product is right. Rebuild only when the stack is unsupported, insecure or blocks every new feature.",
    sections: [
      { h: "Start with an audit, not an opinion", p: ["Before deciding, measure: performance, error rates, security issues, dependency age, test coverage and how long simple changes take. A short audit usually makes the answer obvious."] },
      { h: "When improving is right", p: ["If users like the product and issues are specific — slow pages, a few bugs, dated UI — targeted fixes deliver results in days and keep everything that already works."] },
      { h: "When to refactor gradually", p: ["If the product is right but the code is tangled, replace it piece by piece. New modules use the modern stack while old ones keep running, so there's no risky big-bang launch."] },
      { h: "When a rebuild is justified", p: ["Rebuild when the framework is end-of-life, security can't be fixed, the architecture can't support the product's direction, or every feature costs several times what it should."] },
      { h: "Protect what you've earned", p: ["Whatever you choose, keep URLs and SEO, migrate data carefully and run old and new side by side until the numbers confirm the switch."] },
    ],
  },
];
