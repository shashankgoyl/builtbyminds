import type { Metadata } from "next";
import { site, absoluteUrl, socialLinks } from "./site";

type MetaInput = { title: string; description: string; path: string; keywords?: string[]; type?: "website" | "article"; publishedTime?: string };

export function pageMeta({ title, description, path, keywords, type = "website", publishedTime }: MetaInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    keywords: keywords ?? [...site.keywords],
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url,
      siteName: site.name,
      type,
      locale: "en_US",
      images: [{ url: absoluteUrl("/og.png"), width: 1200, height: 630, alt: `${site.name} — ${site.tagline}` }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: [absoluteUrl("/og.png")] },
  };
}

/* ---------- JSON-LD (schema.org) — used by Google rich results and AI answer engines ---------- */

const orgId = `${site.url}/#organization`;

export const organizationLd = () => ({
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": orgId,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: absoluteUrl("/icon.svg"),
  image: absoluteUrl("/og.png"),
  description: site.description,
  slogan: site.tagline,
  foundingDate: site.founded,
  email: site.email,
  ...(site.phone ? { telephone: site.phone } : {}),
  address: { "@type": "PostalAddress", addressCountry: site.location.countryCode, ...(site.location.city ? { addressLocality: site.location.city } : {}) },
  areaServed: site.areaServed.map((a) => ({ "@type": "Place", name: a })),
  knowsAbout: [
    "Web development", "Next.js", "React", "SaaS development", "Mobile app development", "Artificial intelligence",
    "AI agents", "Large language models", "Retrieval-augmented generation", "UI/UX design", "Business process automation",
    "Cloud infrastructure", "Search engine optimization", "Legacy software modernization",
  ],
  sameAs: socialLinks(),
  contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: site.email, availableLanguage: ["English", "Hindi"], areaServed: "Worldwide" }],
});

export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  description: site.shortDescription,
  publisher: { "@id": orgId },
  inLanguage: "en",
});

export const faqLd = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
    "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path),
  })),
});

export const serviceLd = (s: { title: string; summary: string; slug: string; deliverables: string[] }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.title,
  serviceType: s.title,
  description: s.summary,
  url: absoluteUrl(`/services/${s.slug}/`),
  provider: { "@id": orgId },
  areaServed: "Worldwide",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: `${s.title} deliverables`,
    itemListElement: s.deliverables.map((d) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: d } })),
  },
});

export const articleLd = (p: { title: string; description: string; slug: string; date: string }) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: p.title,
  description: p.description,
  datePublished: p.date,
  dateModified: p.date,
  url: absoluteUrl(`/blog/${p.slug}/`),
  mainEntityOfPage: absoluteUrl(`/blog/${p.slug}/`),
  image: absoluteUrl("/og.png"),
  author: { "@id": orgId },
  publisher: { "@id": orgId },
});

export const howToLd = (name: string, steps: { title: string; text: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "HowTo",
  name,
  step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.text })),
});
