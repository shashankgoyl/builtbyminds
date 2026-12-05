import Link from "next/link";
import type { Metadata } from "next";
import { BuildConsole } from "@/components/BuildConsole";
import { GlowCard } from "@/components/GlowCard";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { Container, CtaBand, FaqList, SectionHead } from "@/components/ui";
import { engagement, faqs, process, services, stack } from "@/lib/content";
import { faqLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — Custom Software, Websites & AI Product Studio` },
  description: site.description,
  alternates: { canonical: "/" },
};

const bring = [
  { t: "Just an idea", d: "A sentence, a voice note, a napkin sketch. We'll shape it into a plan." },
  { t: "A spec or Figma file", d: "We'll pressure-test it, estimate it and build it pixel-perfect." },
  { t: "A half-built product", d: "Left by a freelancer or agency? We audit, stabilise and finish it." },
  { t: "A live product that needs more", d: "Faster, prettier, more secure, more features — or AI inside it." },
];

const why = [
  { t: "Senior-led, end to end", d: "Strategy, design, engineering and launch under one roof — no hand-offs between vendors." },
  { t: "Global standards, honest pricing", d: "The craft you'd expect from studios in San Francisco or London, with India-based efficiency." },
  { t: "You see progress weekly", d: "Live staging link, weekly demos and a shared channel from day one." },
  { t: "Built to rank and scale", d: "SEO, performance, accessibility and clean architecture are defaults, not add-ons." },
  { t: "AI-native team", d: "We use AI to build faster — and we know how to ship AI features that actually work." },
  { t: "You own everything", d: "Code, designs, accounts and IP are yours. NDA on request." },
];

export default function Home() {
  const homeFaqs = faqs.slice(0, 6);
  return (
    <>
      <JsonLd data={faqLd(homeFaqs)} />

      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28">
        <div className="bg-grid absolute inset-0" aria-hidden />
        <div className="aurora absolute inset-0" aria-hidden />
        <Container className="relative grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <Reveal>
              <Link href="/services/ai-product-development/" className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.04] py-1.5 pl-1.5 pr-4 text-sm text-mist transition-colors hover:text-white">
                <span className="rounded-full bg-lime px-2.5 py-0.5 text-xs font-semibold text-black">New</span>
                AI agents & copilots for your business <Icon name="arrow" className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-7 text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.035em] text-white sm:text-7xl">
                You imagine it.<br />
                <span className="text-gradient">We build it.</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-mist sm:text-xl">
                {site.name} is a software studio that designs and builds <strong className="font-medium text-white">websites, web apps, mobile apps and AI products</strong> — from a blank page, or from wherever your product is today.
              </p>
            </Reveal>
            <Reveal delay={240} className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact/" className="btn-primary">Start a project <Icon name="arrow" className="h-4 w-4" /></Link>
              <Link href="/services/" className="btn-ghost">Explore services</Link>
            </Reveal>
            <Reveal delay={320}>
              <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-mist">
                {["Free scoping call", "Fixed quotes", "You own the code", "Clients worldwide"].map((x) => (
                  <li key={x} className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-lime" />{x}</li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={200} className="lg:pl-6">
            <div className="animate-float"><BuildConsole /></div>
          </Reveal>
        </Container>
      </section>

      {/* ---------- STACK MARQUEE ---------- */}
      <section aria-label="Technologies we use" className="border-y border-line bg-ink-2/60 py-6">
        <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
            {[...stack, ...stack].map((s, i) => (
              <span key={i} className="flex items-center gap-10 font-mono text-sm text-white/55">{s}<span className="text-lime/50">✦</span></span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- ANSWER BLOCK (AEO) ---------- */}
      <Container className="mt-24">
        <Reveal>
          <div className="grid gap-8 rounded-3xl border border-line bg-white/[0.02] p-8 sm:p-10 lg:grid-cols-[auto_1fr] lg:gap-14">
            <h2 className="font-mono text-sm uppercase tracking-widest text-lime">What is BuiltByMinds?</h2>
            <p className="text-xl leading-relaxed text-white/90 sm:text-2xl">
              BuiltByMinds is a full-service software development studio. We build <em className="not-italic text-white">any kind of digital product</em> — websites, SaaS platforms, mobile apps, AI agents and automations — <em className="not-italic text-white">from scratch</em>, and we <em className="not-italic text-white">improve existing ones</em> with redesigns, speed and SEO fixes, new features and modernization. Based in India, working with clients worldwide.
            </p>
          </div>
        </Reveal>
      </Container>

      {/* ---------- SERVICES BENTO ---------- */}
      <Container className="mt-28">
        <SectionHead eyebrow="What we do" title={<>Everything it takes to <span className="text-gradient">ship software.</span></>} intro="One team for strategy, design, engineering, AI and launch. Pick one service or hand us the whole thing." />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 4) * 70} className={[2, 5, 6, 7].includes(i) ? "sm:col-span-2" : ""}>
              <Link href={`/services/${s.slug}/`} className="block h-full">
                <GlowCard className="flex h-full flex-col p-7">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-white/[0.04] text-lime"><Icon name={s.icon} /></span>
                    <Icon name="arrow" className="h-4 w-4 -rotate-45 text-mist" />
                  </div>
                  <h3 className="mt-8 text-xl font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 text-mist">{s.short}</p>
                  {[2, 5, 6, 7].includes(i) && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {s.stack.slice(0, 5).map((t) => <span key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-white/60">{t}</span>)}
                    </div>
                  )}
                </GlowCard>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* ---------- SCRATCH vs IMPROVE ---------- */}
      <Container className="mt-32">
        <div className="grid gap-4 lg:grid-cols-2">
          {[
            { k: "From scratch", h: "Bring an idea. Leave with a product.", d: "Discovery, design, build and launch — we take a concept to a live, scalable product with a clear plan and fixed milestones.", pts: ["Product strategy & scoping", "UX/UI design in Figma", "Full-stack development", "Launch, SEO & analytics"], href: "/services/web-app-saas-development/" },
            { k: "Make it better", h: "Already built? We'll take it further.", d: "Audits, bug fixes, redesigns, performance and SEO work, new features, AI add-ons and migrations to a modern stack — without starting over.", pts: ["Code & security audit", "Speed and SEO fixes", "Redesign & new features", "Modernize legacy code"], href: "/services/app-improvement-modernization/" },
          ].map((c, i) => (
            <Reveal key={c.k} delay={i * 100}>
              <div className={`relative h-full overflow-hidden rounded-3xl border border-line p-8 sm:p-12 ${i === 0 ? "bg-gradient-to-br from-violet/20 via-ink-2 to-ink-2" : "bg-gradient-to-br from-cyan/15 via-ink-2 to-ink-2"}`}>
                <p className="font-mono text-xs uppercase tracking-widest text-lime">{c.k}</p>
                <h3 className="mt-4 text-3xl font-semibold tracking-tight text-white">{c.h}</h3>
                <p className="mt-4 text-mist">{c.d}</p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {c.pts.map((p) => <li key={p} className="flex items-center gap-2.5 text-white/85"><Icon name="check" className="h-4 w-4 text-lime" />{p}</li>)}
                </ul>
                <Link href={c.href} className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-white hover:text-lime">Learn more <Icon name="arrow" className="h-4 w-4" /></Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* ---------- WHAT YOU CAN BRING ---------- */}
      <Container className="mt-32">
        <SectionHead eyebrow="Any starting point" title="Bring us anything." intro="You don't need a perfect spec. Here's where our clients usually start." center />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {bring.map((b, i) => (
            <Reveal key={b.t} delay={i * 80}>
              <div className="card h-full p-6">
                <p className="font-mono text-xs text-mist">0{i + 1}</p>
                <h3 className="mt-6 text-lg font-semibold text-white">{b.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{b.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* ---------- PROCESS ---------- */}
      <Container className="mt-32">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead eyebrow="How it works" title="A clear path from idea to launch." intro="Six steps, written plans, weekly demos. You always know what's being built, when it ships and what it costs." />
            <Reveal><Link href="/process/" className="btn-ghost mt-8">Full process <Icon name="arrow" className="h-4 w-4" /></Link></Reveal>
          </div>
          <ol className="relative space-y-4 before:absolute before:left-[1.4rem] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-violet before:via-cyan before:to-lime">
            {process.map((p, i) => (
              <Reveal as="li" key={p.step} delay={i * 60} className="relative pl-16">
                <span className="absolute left-0 top-5 grid h-11 w-11 place-items-center rounded-full border border-line bg-ink font-mono text-xs text-lime">{p.step}</span>
                <div className="card p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                    <span className="font-mono text-xs text-mist">{p.time}</span>
                  </div>
                  <p className="mt-2 text-mist">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>

      {/* ---------- WHY ---------- */}
      <Container className="mt-32">
        <SectionHead eyebrow="Why BuiltByMinds" title={<>Studio quality. <span className="text-gradient">Startup speed.</span></>} center />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {why.map((w, i) => (
            <Reveal key={w.t} delay={(i % 3) * 70} className="bg-ink p-8 transition-colors hover:bg-ink-2">
              <h3 className="text-lg font-semibold text-white">{w.t}</h3>
              <p className="mt-2 leading-relaxed text-mist">{w.d}</p>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* ---------- ENGAGEMENT ---------- */}
      <Container className="mt-32">
        <SectionHead eyebrow="Ways to work together" title="Pick the model that fits." intro="Every engagement starts with a free scoping call and a written proposal." />
        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {engagement.map((e, i) => (
            <Reveal key={e.name} delay={i * 90}>
              <div className={`card flex h-full flex-col p-8 ${e.featured ? "!border-lime/40 bg-gradient-to-b from-lime/[0.07] to-transparent" : ""}`}>
                {e.featured && <span className="mb-4 w-fit rounded-full bg-lime px-3 py-1 text-xs font-semibold text-black">Most popular</span>}
                <h3 className="text-xl font-semibold text-white">{e.name}</h3>
                <p className="mt-1 text-sm text-mist">Best for: {e.best}</p>
                <ul className="mt-7 flex-1 space-y-3">
                  {e.points.map((p) => <li key={p} className="flex items-start gap-2.5 text-white/85"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-lime" />{p}</li>)}
                </ul>
                <Link href="/contact/" className={`${e.featured ? "btn-primary" : "btn-ghost"} mt-8 justify-center`}>{e.cta}</Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* ---------- FAQ ---------- */}
      <Container className="mt-32">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead eyebrow="FAQ" title="Questions, answered." intro="Can't find yours? Ask us anything — we reply within one business day." />
          <Reveal><FaqList items={homeFaqs} /><Link href="/faq/" className="mt-6 inline-flex items-center gap-2 text-sm text-white hover:text-lime">All questions <Icon name="arrow" className="h-4 w-4" /></Link></Reveal>
        </div>
      </Container>

      <CtaBand />
    </>
  );
}
