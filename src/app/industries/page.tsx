import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { Container, CtaBand, PageHero } from "@/components/ui";
import { industries } from "@/lib/content";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Industries We Build For",
  description: "Software, websites and AI products for startups, e-commerce, SaaS, healthcare, education, real estate, fintech, agencies and logistics.",
  path: "/industries/",
});

export default function Industries() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Industries", path: "/industries/" }])} />
      <PageHero eyebrow="Industries" crumbs={[{ name: "Industries", href: "/industries/" }]}
        title={<>Built for your industry, <span className="text-gradient">not a template.</span></>}
        intro="Every sector has its own users, rules and integrations. We bring patterns that work and adapt them to how your business really runs." />
      <Container>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <Reveal key={ind.title} delay={(i % 3) * 70}>
              <div className="card h-full p-7">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-line text-lime"><Icon name={ind.icon} /></span>
                <h2 className="mt-6 text-xl font-semibold text-white">{ind.title}</h2>
                <p className="mt-2 leading-relaxed text-mist">{ind.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-center text-mist">Don&apos;t see yours? We&apos;ve likely solved a similar problem — <a href="/contact/" className="text-white underline decoration-lime underline-offset-4">tell us about it</a>.</p>
      </Container>
      <CtaBand />
    </>
  );
}
