import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Container, CtaBand } from "@/components/ui";
import { posts } from "@/lib/content";
import { articleLd, breadcrumbLd, pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() { return posts.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({ title: p.title, description: p.description, path: `/blog/${p.slug}/`, type: "article", publishedTime: p.date });
}

const anchor = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <JsonLd data={[articleLd(p), breadcrumbLd([{ name: "Insights", path: "/blog/" }, { name: p.title, path: `/blog/${p.slug}/` }])]} />
      <article className="pt-32 sm:pt-40">
        <Container className="max-w-3xl">
          <nav aria-label="Breadcrumb" className="font-mono text-xs text-mist"><Link href="/blog/" className="hover:text-white">← All insights</Link></nav>
          <p className="mt-8 font-mono text-xs text-lime">{p.tag} · {p.readMins} min read · <time dateTime={p.date}>{p.date}</time></p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">{p.title}</h1>
          <p className="mt-5 text-lg text-mist">{p.description}</p>
          <aside className="mt-10 rounded-2xl border border-lime/30 bg-lime/[0.05] p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-lime">TL;DR</p>
            <p className="mt-2 text-white/90">{p.tldr}</p>
          </aside>
          <nav aria-label="Contents" className="mt-10 rounded-2xl border border-line p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-mist">In this article</p>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-white/80">
              {p.sections.map((s) => <li key={s.h}><a href={`#${anchor(s.h)}`} className="hover:text-lime">{s.h}</a></li>)}
            </ol>
          </nav>
          <div className="prose-bbm mt-6">
            {p.sections.map((s) => (
              <section key={s.h}>
                <h2 id={anchor(s.h)}>{s.h}</h2>
                {s.p.map((t) => <p key={t}>{t}</p>)}
                {s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
              </section>
            ))}
          </div>
        </Container>
      </article>
      <CtaBand title="Want help putting this into practice?" />
    </>
  );
}
