import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { Container, CtaBand, PageHero } from "@/components/ui";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "About Us",
  description: "BuiltByMinds is a product studio of designers, engineers and AI specialists building websites, apps and AI products for founders and businesses worldwide.",
  path: "/about/",
});

const values = [
  ["Ownership", "We treat your product like our own — and tell you when an idea won't work."],
  ["Craft", "Details matter: load times, empty states, error messages, accessibility."],
  ["Clarity", "Plain language, written plans and honest timelines."],
  ["Curiosity", "New tools, especially AI, are evaluated on results — not hype."],
];

export default function About() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "About", path: "/about/" }]), { "@context": "https://schema.org", "@type": "AboutPage", name: `About ${site.name}`, url: `${site.url}/about/`, about: { "@id": `${site.url}/#organization` } }]} />
      <PageHero eyebrow="About" crumbs={[{ name: "About", href: "/about/" }]}
        title={<>Minds that <span className="text-gradient">build things.</span></>}
        intro={`${site.name} is a software studio of product designers, engineers and AI specialists. We exist so that anyone with an idea — or a product that needs to be better — has one team they can trust to build it right.`} />
      <Container>
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight text-white">Our story</h2>
            <div className="prose-bbm">
              <p>We started {site.name} after seeing the same thing again and again: good ideas slowed down by agencies that over-promise, freelancers who disappear, and codebases nobody wants to touch.</p>
              <p>So we built the studio we wished existed — senior people, modern tools, clear communication and a habit of shipping every week. We take inspiration from the best product teams in the US and Europe and combine it with the speed and value of building from India.</p>
              <p>Today we build websites, SaaS platforms, mobile apps and AI products for founders and businesses around the world — and we rescue and upgrade the ones that already exist.</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="text-3xl font-semibold tracking-tight text-white">What we value</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {values.map(([t, d]) => <div key={t} className="card p-6"><h3 className="font-semibold text-white">{t}</h3><p className="mt-2 text-sm text-mist">{d}</p></div>)}
            </div>
          </Reveal>
        </div>
        <Reveal>
          <section className="mt-24 rounded-3xl border border-line bg-white/[0.02] p-8 sm:p-10">
            <h2 className="font-mono text-sm uppercase tracking-widest text-lime">Quick facts</h2>
            <dl className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[["Company", site.name], ["Based in", site.location.country], ["Serves", "Clients worldwide"], ["Focus", "Web, SaaS, mobile & AI"]].map(([k, v]) => (
                <div key={k}><dt className="text-sm text-mist">{k}</dt><dd className="mt-1 text-lg font-medium text-white">{v}</dd></div>
              ))}
            </dl>
          </section>
        </Reveal>
      </Container>
      <CtaBand title="Let's build something together." />
    </>
  );
}
