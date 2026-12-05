import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { Container, CtaBand, FaqList, PageHero } from "@/components/ui";
import { services } from "@/lib/content";
import { breadcrumbLd, faqLd, pageMeta, serviceLd } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() { return services.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return pageMeta({ title: `${s.title} Services`, description: s.summary.slice(0, 158), path: `/services/${s.slug}/`, keywords: [s.title, ...s.useCases, ...s.stack] });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={[serviceLd(s), faqLd(s.faqs), breadcrumbLd([{ name: "Services", path: "/services/" }, { name: s.title, path: `/services/${s.slug}/` }])]} />
      <PageHero eyebrow={s.title} title={s.headline} intro={s.short}
        crumbs={[{ name: "Services", href: "/services/" }, { name: s.title, href: `/services/${s.slug}/` }]} />

      <Container>
        <Reveal>
          <section aria-labelledby="overview" className="rounded-3xl border border-line bg-white/[0.02] p-8 sm:p-10">
            <h2 id="overview" className="font-mono text-sm uppercase tracking-widest text-lime">What is our {s.title.toLowerCase()} service?</h2>
            <p className="mt-4 text-xl leading-relaxed text-white/90">{s.summary}</p>
          </section>
        </Reveal>

        <div className="mt-20 grid gap-14 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight text-white">What you get</h2>
            <ul className="mt-8 space-y-3">
              {s.deliverables.map((d) => (
                <li key={d} className="card flex items-center gap-4 !rounded-xl p-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-lime/10 text-lime"><Icon name="check" className="h-4 w-4" /></span><span className="text-white/90">{d}</span></li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="text-3xl font-semibold tracking-tight text-white">Common projects</h2>
            <ul className="mt-8 flex flex-wrap gap-3">
              {s.useCases.map((u) => <li key={u} className="rounded-full border border-line bg-white/[0.03] px-4 py-2 text-white/85">{u}</li>)}
            </ul>
            <h2 className="mt-14 text-3xl font-semibold tracking-tight text-white">Technologies</h2>
            <ul className="mt-8 flex flex-wrap gap-2">
              {s.stack.map((t) => <li key={t} className="rounded-lg border border-line px-3 py-1.5 font-mono text-sm text-mist">{t}</li>)}
            </ul>
            <p className="mt-6 text-sm text-mist">We choose tools to fit your goals, budget and team — not the other way around.</p>
          </Reveal>
        </div>

        <section className="mt-24" aria-labelledby="faq">
          <h2 id="faq" className="text-3xl font-semibold tracking-tight text-white">{s.title}: frequently asked questions</h2>
          <div className="mt-8"><FaqList items={s.faqs} /></div>
        </section>

        <section className="mt-24" aria-labelledby="related">
          <h2 id="related" className="text-2xl font-semibold text-white">Related services</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}/`} className="card block p-6">
                <span className="text-lime"><Icon name={o.icon} /></span>
                <h3 className="mt-4 font-semibold text-white">{o.title}</h3>
                <p className="mt-1 text-sm text-mist">{o.short}</p>
              </Link>
            ))}
          </div>
        </section>
      </Container>
      <CtaBand title={`Let's talk about your ${s.title.toLowerCase()} project.`} />
    </>
  );
}
