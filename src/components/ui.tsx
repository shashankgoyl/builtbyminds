import Link from "next/link";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-5 lg:px-8 ${className}`}>{children}</div>;
}

export function SectionHead({ eyebrow, title, intro, center = false }: { eyebrow: string; title: React.ReactNode; intro?: string; center?: boolean }) {
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl sm:leading-[1.05]">{title}</h2>
      {intro && <p className="mt-5 text-lg leading-relaxed text-mist">{intro}</p>}
    </Reveal>
  );
}

export function PageHero({ eyebrow, title, intro, crumbs }: { eyebrow: string; title: React.ReactNode; intro: string; crumbs?: { name: string; href: string }[] }) {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div className="aurora absolute inset-0 opacity-70" aria-hidden />
      <Container className="relative">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-8 font-mono text-xs text-mist">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              {crumbs.map((c) => (<li key={c.href} className="flex items-center gap-2"><span aria-hidden>/</span><Link href={c.href} className="hover:text-white">{c.name}</Link></li>))}
            </ol>
          </nav>
        )}
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-6xl sm:leading-[1.02]">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">{intro}</p>
      </Container>
    </section>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white/[0.015]">
      {items.map((f) => (
        <details key={f.q} className="group px-6 py-5">
          <summary className="flex items-start justify-between gap-6">
            <h3 className="text-base font-medium text-white sm:text-lg">{f.q}</h3>
            <span className="faq-icon mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line text-lime transition-transform"><Icon name="plus" className="h-3.5 w-3.5" /></span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-mist">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({ title = "Have an idea, a half-built product or a broken one?", text = "Tell us what you need. You'll get a clear plan, timeline and quote — usually within a few days of our first call." }: { title?: string; text?: string }) {
  return (
    <Container className="mt-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-ink-2 px-6 py-16 text-center sm:px-16 sm:py-20">
          <div className="aurora absolute inset-0" aria-hidden />
          <div className="bg-grid absolute inset-0 opacity-60" aria-hidden />
          <div className="relative">
            <h2 className="mx-auto max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-mist">{text}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/contact/" className="btn-primary">Start your project <Icon name="arrow" className="h-4 w-4" /></Link>
              <Link href="/process/" className="btn-ghost">See how we work</Link>
            </div>
          </div>
        </div>
      </Reveal>
    </Container>
  );
}
