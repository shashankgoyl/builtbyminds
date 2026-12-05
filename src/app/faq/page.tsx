import { JsonLd } from "@/components/JsonLd";
import { Container, CtaBand, FaqList, PageHero } from "@/components/ui";
import { faqs, services } from "@/lib/content";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "FAQ — Working With BuiltByMinds",
  description: "Answers about services, cost, timelines, code ownership, AI development, international clients and how to start a project with BuiltByMinds.",
  path: "/faq/",
});

export default function Faq() {
  const serviceFaqs = services.flatMap((s) => s.faqs);
  return (
    <>
      <JsonLd data={[faqLd([...faqs, ...serviceFaqs]), breadcrumbLd([{ name: "FAQ", path: "/faq/" }])]} />
      <PageHero eyebrow="FAQ" crumbs={[{ name: "FAQ", href: "/faq/" }]} title="Frequently asked questions" intro="Straight answers about how we work, what we build and what it costs." />
      <Container className="space-y-16">
        <section><h2 className="mb-6 text-2xl font-semibold text-white">General</h2><FaqList items={faqs} /></section>
        {services.map((s) => (
          <section key={s.slug}><h2 className="mb-6 text-2xl font-semibold text-white">{s.title}</h2><FaqList items={s.faqs} /></section>
        ))}
      </Container>
      <CtaBand />
    </>
  );
}
