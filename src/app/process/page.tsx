import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { Container, CtaBand, PageHero } from "@/components/ui";
import { process } from "@/lib/content";
import { breadcrumbLd, howToLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Process — How We Build Software",
  description: "Discover, scope, design, build, launch and grow: the six-step process BuiltByMinds uses to take software from idea to production with fixed milestones and weekly demos.",
  path: "/process/",
});

const principles = [
  ["Written over verbal", "Scope, decisions and changes are documented so nothing is lost or assumed."],
  ["Small, frequent releases", "Weekly demos on a live staging link — feedback early, never a big surprise at the end."],
  ["Quality built in", "Code review, automated tests, accessibility and performance budgets on every sprint."],
  ["Transparent budgets", "Fixed price or capped budget per milestone. Change requests are estimated before work starts."],
];

export default function ProcessPage() {
  return (
    <>
      <JsonLd data={[howToLd("How BuiltByMinds builds a software product", process), breadcrumbLd([{ name: "Process", path: "/process/" }])]} />
      <PageHero eyebrow="Process" crumbs={[{ name: "Process", href: "/process/" }]}
        title={<>From first call to <span className="text-gradient">live product.</span></>}
        intro="A predictable, transparent process borrowed from the best product teams in the world — and tuned for speed." />
      <Container>
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {process.map((p, i) => (
            <Reveal as="li" key={p.step} delay={(i % 3) * 80}>
              <div className="card h-full p-8">
                <p className="font-mono text-5xl font-semibold text-white/10">{p.step}</p>
                <h2 className="mt-4 text-2xl font-semibold text-white">{p.title}</h2>
                <p className="mt-1 font-mono text-xs text-lime">{p.time}</p>
                <p className="mt-4 leading-relaxed text-mist">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <section className="mt-28">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Principles we don&apos;t compromise on</h2>
          <div className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
            {principles.map(([t, d]) => (
              <div key={t} className="bg-ink p-8"><h3 className="text-lg font-semibold text-white">{t}</h3><p className="mt-2 text-mist">{d}</p></div>
            ))}
          </div>
        </section>
      </Container>
      <CtaBand />
    </>
  );
}
