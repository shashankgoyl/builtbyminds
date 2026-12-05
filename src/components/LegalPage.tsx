import Link from "next/link";
import { Container, PageHero } from "./ui";
import { site } from "@/lib/site";

export type Block = string | { list: string[] } | { table: { head: string[]; rows: string[][] } } | { note: string };
export type LegalSection = { h: string; blocks: Block[] };

const slug = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Renders **bold** and [text](/link/) inside plain strings. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**")) return <strong key={i} className="font-semibold text-white">{p.slice(2, -2)}</strong>;
        const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (m) {
          const internal = m[2].startsWith("/");
          return internal
            ? <Link key={i} href={m[2]} className="text-white underline decoration-lime/60 underline-offset-4">{m[1]}</Link>
            : <a key={i} href={m[2]} className="text-white underline decoration-lime/60 underline-offset-4">{m[1]}</a>;
        }
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}

export function LegalPage({ title, intro, path, sections }: { title: string; intro: string; path: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} intro={intro} crumbs={[{ name: title, href: path }]} />
      <Container className="grid gap-12 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-28 rounded-2xl border border-line p-5">
            <p className="font-mono text-xs uppercase tracking-widest text-mist">On this page</p>
            <ol className="mt-3 space-y-2 text-sm">
              {sections.map((s, i) => <li key={s.h}><a href={`#${slug(s.h)}`} className="text-white/70 hover:text-lime">{i + 1}. {s.h}</a></li>)}
            </ol>
          </div>
        </nav>
        <article className="prose-bbm max-w-3xl">
          <p className="!text-sm !text-mist">Effective date: {site.legal.effectiveDate} · Last updated: {site.legal.effectiveDate}</p>
          {sections.map((s, i) => (
            <section key={s.h} id={slug(s.h)} className="scroll-mt-28">
              <h2>{i + 1}. {s.h}</h2>
              {s.blocks.map((b, j) => {
                if (typeof b === "string") return <p key={j}><Rich text={b} /></p>;
                if ("list" in b) return <ul key={j}>{b.list.map((l) => <li key={l}><Rich text={l} /></li>)}</ul>;
                if ("note" in b) return <p key={j} className="whitespace-pre-line rounded-xl border border-lime/25 bg-lime/[0.05] !p-4 !text-white/85"><Rich text={b.note} /></p>;
                return (
                  <div key={j} className="my-5 overflow-x-auto rounded-xl border border-line">
                    <table className="w-full min-w-[34rem] text-left text-sm">
                      <thead className="bg-white/[0.04] text-white"><tr>{b.table.head.map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr></thead>
                      <tbody className="divide-y divide-line text-mist">
                        {b.table.rows.map((r) => <tr key={r[0]}>{r.map((c, k) => <td key={k} className="px-4 py-3 align-top"><Rich text={c} /></td>)}</tr>)}
                      </tbody>
                    </table>
                  </div>
                );
              })}
            </section>
          ))}
        </article>
      </Container>
    </>
  );
}

/** Shared identity line, e.g. "BuiltByMinds, a sole proprietorship, New Delhi, India" */
export const whoWeAre = () =>
  `**${site.legalName}**${site.legal.entityType ? `, ${site.legal.entityType},` : ""} with its place of business at ${site.legal.registeredAddress}${site.legal.gstin ? ` (GSTIN ${site.legal.gstin})` : ""}`;
