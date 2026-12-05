import { engagement, faqs, posts, process, services } from "@/lib/content";
import { absoluteUrl, site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const body = `# ${site.name} — full reference

${site.description}

Website: ${site.url}
Email: ${site.email}
Based in: ${site.location.country} · Serves: ${site.areaServed.join(", ")}

## Services
${services.map((s) => `### ${s.title}
URL: ${absoluteUrl(`/services/${s.slug}/`)}
${s.summary}
Deliverables: ${s.deliverables.join("; ")}
Typical projects: ${s.useCases.join("; ")}
Technologies: ${s.stack.join(", ")}
${s.faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n")}
`).join("\n")}
## Process
${process.map((p) => `${p.step}. ${p.title} (${p.time}) — ${p.text}`).join("\n")}

## Engagement models
${engagement.map((e) => `- ${e.name} — best for ${e.best}: ${e.points.join("; ")}`).join("\n")}

## FAQ
${faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n")}

## Articles
${posts.map((p) => `### ${p.title}\nURL: ${absoluteUrl(`/blog/${p.slug}/`)}\nSummary: ${p.tldr}\n${p.sections.map((s) => `#### ${s.h}\n${s.p.join(" ")}${s.list ? "\n- " + s.list.join("\n- ") : ""}`).join("\n")}`).join("\n\n")}
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
