/**
 * Single source of truth for brand facts.
 * Change these once and every page, meta tag, JSON-LD block, sitemap and llms.txt follows.
 * ⚠️ Replace the placeholder domain, email, phone and socials before going live.
 */
export const site = {
  name: "BuiltByMinds",
  legalName: "BuiltByMinds",
  url: "https://builtbyminds.trippycrush.com", // ← your live domain (no trailing slash)
  tagline: "We build software, websites and AI products — from scratch or from where you are.",
  description:
    "BuiltByMinds is a software studio that designs and builds custom websites, web apps, SaaS platforms, mobile apps and AI products from scratch — and upgrades, fixes and scales existing ones. Based in India, working with clients worldwide.",
  shortDescription:
    "Custom software, websites and AI products — built from scratch or improved. A full-stack product studio for founders and businesses worldwide.",
  email: "hello@builtbyminds.com", // ← replace
  phone: "", // ← e.g. "+91 98xxxxxxx" (leave empty to hide)
  whatsapp: "", // ← digits only, e.g. "9198xxxxxxxx" (leave empty to hide)
  location: { city: "New Delhi", region: "Delhi", country: "India", countryCode: "IN" },
  /** Legal details used by the Privacy Policy, Terms, Cookie and Refund pages. ⚠️ Fill the blanks before launch. */
  legal: {
    entityType: "", // e.g. "a sole proprietorship", "an LLP", "a private limited company (CIN: …)"
    registeredAddress: "New Delhi, Delhi, India", // ← full registered address
    gstin: "", // ← optional, shown if filled
    jurisdiction: "the courts at New Delhi, India",
    grievanceOfficer: { name: "Grievance Officer", email: "grievance@builtbyminds.com" }, // ← real name + inbox
    effectiveDate: "5 December 2026",
    grievanceDays: 30, // promised response time for privacy requests / complaints (legal maximum is longer)
  },
  areaServed: ["Worldwide", "India", "United States", "United Kingdom", "UAE", "Europe", "Australia", "Canada"],
  founded: "2026",
  socials: {
    linkedin: "", // ← https://www.linkedin.com/company/...
    x: "", // ← https://x.com/...
    github: "", // ← https://github.com/...
    instagram: "",
  },
  responseTime: "within one business day",
  keywords: [
    "custom software development",
    "website development company",
    "Next.js development agency",
    "AI product development",
    "AI agent development",
    "SaaS MVP development",
    "web app development",
    "mobile app development",
    "UI UX design studio",
    "software development company India",
    "hire developers India",
    "website redesign",
    "legacy app modernization",
    "business automation",
  ],
} as const;

export const nav = [
  { href: "/services/", label: "Services" },
  { href: "/industries/", label: "Industries" },
  { href: "/process/", label: "Process" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/about/", label: "About" },
  { href: "/blog/", label: "Insights" },
] as const;

export const absoluteUrl = (path = "/") => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;

export const socialLinks = () => Object.values(site.socials).filter(Boolean) as string[];
