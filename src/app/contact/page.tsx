import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Container, PageHero } from "@/components/ui";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Start a Project — Contact Us",
  description: "Tell BuiltByMinds about your website, app, AI product or the product you want to improve. Free scoping call, reply within one business day.",
  path: "/contact/",
});

export default function Contact() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Contact", path: "/contact/" }]), { "@context": "https://schema.org", "@type": "ContactPage", name: "Contact BuiltByMinds", url: `${site.url}/contact/` }]} />
      <PageHero eyebrow="Start a project" crumbs={[{ name: "Contact", href: "/contact/" }]}
        title={<>Tell us what you&apos;re <span className="text-gradient">building.</span></>}
        intro="New idea or existing product — share a few details and we'll come back with questions, a plan and a quote." />
      <Container className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <ContactForm />
        <aside className="space-y-4">
          <a href={`mailto:${site.email}`} className="card flex items-center gap-4 p-6">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-lime/10 text-lime"><Icon name="mail" /></span>
            <span><span className="block text-sm text-mist">Email us</span><span className="font-medium text-white">{site.email}</span></span>
          </a>
          {site.whatsapp && (
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener" className="card flex items-center gap-4 p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-lime/10 text-lime"><Icon name="chat" /></span>
              <span><span className="block text-sm text-mist">WhatsApp</span><span className="font-medium text-white">Chat with us</span></span>
            </a>
          )}
          <div className="card p-6">
            <h2 className="font-semibold text-white">What happens next?</h2>
            <ol className="mt-4 space-y-3 text-sm text-mist">
              {["We read your brief and reply " + site.responseTime + ".", "A free 30–60 minute discovery call.", "A written proposal: scope, timeline, price.", "Kick-off — usually within a week."].map((s, i) => (
                <li key={s} className="flex gap-3"><span className="font-mono text-lime">0{i + 1}</span>{s}</li>
              ))}
            </ol>
          </div>
        </aside>
      </Container>
    </>
  );
}
