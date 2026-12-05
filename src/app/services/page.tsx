import Link from "next/link";
import { GlowCard } from "@/components/GlowCard";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { Container, CtaBand, PageHero } from "@/components/ui";
import { services } from "@/lib/content";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMeta({
  title: "Software Development Services — Web, SaaS, Mobile & AI",
  description: "Website development, web apps & SaaS, AI agents, mobile apps, UI/UX design, automation, modernization and cloud. Built from scratch or improved — by BuiltByMinds.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={[
        breadcrumbLd([{ name: "Services", path: "/services/" }]),
        { "@context": "https://schema.org", "@type": "ItemList", itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: absoluteUrl(`/services/${s.slug}/`) })) },
      ]} />
      <PageHero eyebrow="Services" crumbs={[{ name: "Services", href: "/services/" }]}
        title={<>Full-stack product services, <span className="text-gradient">one team.</span></>}
        intro="From a landing page to an AI-powered platform — and from a fresh idea to fixing a product that's already live. Choose a service or let us assemble the right mix." />
      <Container>
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 2) * 80}>
              <Link href={`/services/${s.slug}/`} className="block h-full">
                <GlowCard className="h-full p-8">
                  <div className="flex items-start justify-between gap-6">
                    <span className="grid h-12 w-12 place-items-center rounded-xl border border-line bg-white/[0.04] text-lime"><Icon name={s.icon} /></span>
                    <span className="font-mono text-xs text-mist">0{i + 1}</span>
                  </div>
                  <h2 className="mt-8 text-2xl font-semibold text-white">{s.title}</h2>
                  <p className="mt-3 leading-relaxed text-mist">{s.summary}</p>
                  <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                    {s.deliverables.slice(0, 4).map((d) => <li key={d} className="flex items-start gap-2 text-sm text-white/80"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-lime" />{d}</li>)}
                  </ul>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-white">Explore {s.title} <Icon name="arrow" className="h-4 w-4" /></span>
                </GlowCard>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
      <CtaBand title="Not sure which service you need?" text="Describe the outcome you want. We'll recommend the simplest way to get there." />
    </>
  );
}
