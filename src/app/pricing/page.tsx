import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { Container, CtaBand, FaqList, PageHero } from "@/components/ui";
import { engagement } from "@/lib/content";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Pricing & Engagement Models",
  description: "Fixed-scope projects, dedicated product teams and monthly care plans. Every BuiltByMinds project starts with a free scoping call and a written, fixed or capped quote.",
  path: "/pricing/",
});

const factors = [
  ["Scope", "Number of screens, user roles and core workflows."],
  ["Integrations", "Payments, CRMs, AI models, third-party APIs."],
  ["Design depth", "Using a UI kit vs. a fully custom brand and design system."],
  ["Platforms", "Web only, or web + iOS + Android."],
  ["Timeline", "Faster delivery needs a larger team in parallel."],
  ["Compliance", "Security, data residency and industry regulations."],
];

const priceFaqs = [
  { q: "Why don't you list fixed prices?", a: "Because two 'simple apps' can differ ten-fold in effort. A short scoping call lets us quote accurately instead of padding a generic price." },
  { q: "Do you offer fixed-price projects?", a: "Yes. For well-defined scope we give a fixed price split into milestones. For evolving products we recommend a dedicated team with a monthly cap." },
  { q: "How do payments work?", a: "Typically a small advance to start, then payments tied to delivered milestones. International clients can pay by bank transfer, card or Wise." },
  { q: "Is there a free consultation?", a: "Yes. The discovery call and written proposal are free, with no obligation." },
];

export default function Pricing() {
  return (
    <>
      <JsonLd data={[faqLd(priceFaqs), breadcrumbLd([{ name: "Pricing", path: "/pricing/" }])]} />
      <PageHero eyebrow="Pricing" crumbs={[{ name: "Pricing", href: "/pricing/" }]}
        title={<>Clear quotes. <span className="text-gradient">No surprises.</span></>}
        intro="Every project is priced after a free scoping call — fixed or capped, broken into milestones, in writing." />
      <Container>
        <div className="grid gap-4 lg:grid-cols-3">
          {engagement.map((e, i) => (
            <Reveal key={e.name} delay={i * 90}>
              <div className={`card flex h-full flex-col p-8 ${e.featured ? "!border-lime/40 bg-gradient-to-b from-lime/[0.07] to-transparent" : ""}`}>
                {e.featured && <span className="mb-4 w-fit rounded-full bg-lime px-3 py-1 text-xs font-semibold text-black">Most popular</span>}
                <h2 className="text-2xl font-semibold text-white">{e.name}</h2>
                <p className="mt-2 text-sm text-mist">Best for: {e.best}</p>
                <p className="mt-6 font-mono text-sm text-white/70">Custom quote</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {e.points.map((p) => <li key={p} className="flex items-start gap-2.5 text-white/85"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-lime" />{p}</li>)}
                </ul>
                <Link href="/contact/" className={`${e.featured ? "btn-primary" : "btn-ghost"} mt-8 justify-center`}>{e.cta}</Link>
              </div>
            </Reveal>
          ))}
        </div>
        <section className="mt-28">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">What affects the cost of a software project?</h2>
          <p className="mt-4 max-w-2xl text-mist">Software cost is driven mainly by scope, integrations, design depth, platforms, timeline and compliance needs.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {factors.map(([t, d]) => <div key={t} className="card p-6"><h3 className="font-semibold text-white">{t}</h3><p className="mt-1 text-sm text-mist">{d}</p></div>)}
          </div>
        </section>
        <section className="mt-24"><h2 className="mb-8 text-3xl font-semibold tracking-tight text-white">Pricing FAQ</h2><FaqList items={priceFaqs} /></section>
      </Container>
      <CtaBand title="Get your quote." text="Share your idea or product. We'll come back with scope, timeline and price." />
    </>
  );
}
