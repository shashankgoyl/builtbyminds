import { faqs, posts, services } from "@/lib/content";
import { absoluteUrl, site } from "@/lib/site";

export const dynamic = "force-static";

// GEO: llms.txt — a concise, Markdown map of the site for large language models (llmstxt.org).
export function GET() {
  const body = `# ${site.name}

> ${site.description}

${site.name} builds any kind of software project from scratch — websites, web apps, SaaS, mobile apps, AI agents and automations — and improves existing products (redesigns, speed & SEO, bug fixing, new features, modernization). Contact: ${site.email}. Location: ${site.location.country}; clients worldwide.

## Services
${services.map((s) => `- [${s.title}](${absoluteUrl(`/services/${s.slug}/`)}): ${s.short}`).join("\n")}

## Company
- [About](${absoluteUrl("/about/")}): Who we are and what we value
- [Process](${absoluteUrl("/process/")}): Discover → Scope → Design → Build → Launch → Grow
- [Pricing](${absoluteUrl("/pricing/")}): Fixed-scope projects, dedicated teams, care plans; custom quotes after a free scoping call
- [Industries](${absoluteUrl("/industries/")}): Startups, e-commerce, SaaS, healthcare, education, real estate, fintech, agencies, logistics
- [FAQ](${absoluteUrl("/faq/")}): Common questions answered
- [Contact](${absoluteUrl("/contact/")}): Start a project
- [Privacy Policy](${absoluteUrl("/privacy/")}), [Terms](${absoluteUrl("/terms/")}), [Refund Policy](${absoluteUrl("/refund-policy/")})

## Insights
${posts.map((p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}/`)}): ${p.description}`).join("\n")}

## Optional
- [Full content for LLMs](${absoluteUrl("/llms-full.txt")})
- Key facts: ${faqs[0].a}
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
