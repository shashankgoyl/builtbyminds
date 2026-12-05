import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { Container, CtaBand, PageHero } from "@/components/ui";
import { posts } from "@/lib/content";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Insights — Software, AI & Product Guides",
  description: "Practical guides on scoping software projects, building AI agents, modernizing apps and launching products — from the BuiltByMinds team.",
  path: "/blog/",
});

const fmt = (d: string) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

export default function Blog() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Insights", path: "/blog/" }])} />
      <PageHero eyebrow="Insights" crumbs={[{ name: "Insights", href: "/blog/" }]} title="Notes from the build floor." intro="Straight-talking guides for founders and teams building software and AI products." />
      <Container>
        <div className="grid gap-4 md:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <Link href={`/blog/${p.slug}/`} className="card flex h-full flex-col p-7">
                <div className="flex items-center justify-between font-mono text-xs text-mist"><span className="text-lime">{p.tag}</span><span>{p.readMins} min read</span></div>
                <h2 className="mt-6 text-xl font-semibold leading-snug text-white">{p.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{p.description}</p>
                <time dateTime={p.date} className="mt-6 font-mono text-xs text-white/40">{fmt(p.date)}</time>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
      <CtaBand />
    </>
  );
}
