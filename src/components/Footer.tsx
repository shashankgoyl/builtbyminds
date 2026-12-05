import Link from "next/link";
import { LogoMark } from "./Logo";
import { services } from "@/lib/content";
import { site } from "@/lib/site";

export function Footer() {
  const socials = Object.entries(site.socials).filter(([, v]) => v);
  return (
    <footer className="relative mt-24 border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" className="flex items-center gap-2.5 font-semibold text-white"><LogoMark /> BuiltByMinds</Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist">{site.shortDescription}</p>
            <a href={`mailto:${site.email}`} className="mt-5 inline-block text-sm text-white underline decoration-lime/60 underline-offset-4 hover:decoration-lime">{site.email}</a>
          </div>
          <FooterCol title="Services" links={services.map((s) => ({ href: `/services/${s.slug}/`, label: s.title }))} className="md:col-span-3" />
          <FooterCol title="Company" links={[
            { href: "/about/", label: "About" }, { href: "/process/", label: "Process" }, { href: "/industries/", label: "Industries" },
            { href: "/pricing/", label: "Pricing" }, { href: "/blog/", label: "Insights" }, { href: "/contact/", label: "Contact" },
          ]} className="md:col-span-2" />
          <FooterCol title="Resources" links={[
            { href: "/faq/", label: "FAQ" }, { href: "/llms.txt", label: "llms.txt" }, { href: "/sitemap.xml", label: "Sitemap" },
            { href: "/privacy/", label: "Privacy Policy" }, { href: "/terms/", label: "Terms of Service" },
            { href: "/cookies/", label: "Cookie Policy" }, { href: "/refund-policy/", label: "Refunds & Cancellation" },
          ]} className="md:col-span-3" />
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-xs text-mist sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {site.legalName} · {site.legal.registeredAddress} · Grievance Officer: <a href={`mailto:${site.legal.grievanceOfficer.email}`} className="hover:text-white">{site.legal.grievanceOfficer.email}</a></p>
          {socials.length > 0 && (
            <div className="flex gap-4">
              {socials.map(([k, v]) => <a key={k} href={v} rel="noopener me" target="_blank" className="capitalize hover:text-white">{k}</a>)}
            </div>
          )}
        </div>
      </div>
      <div aria-hidden className="pointer-events-none select-none overflow-hidden">
        <p className="translate-y-[18%] text-center text-[18vw] font-bold leading-none tracking-tighter text-white/[0.03]">BuiltByMinds</p>
      </div>
    </footer>
  );
}

function FooterCol({ title, links, className }: { title: string; links: { href: string; label: string }[]; className?: string }) {
  return (
    <div className={className}>
      <p className="font-mono text-xs uppercase tracking-widest text-white/50">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => <li key={l.href}><Link href={l.href} className="text-sm text-mist transition-colors hover:text-white">{l.label}</Link></li>)}
      </ul>
    </div>
  );
}
