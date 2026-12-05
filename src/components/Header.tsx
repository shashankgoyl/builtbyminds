"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { nav } from "@/lib/site";
import { Icon } from "./Icon";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? "border-b border-line bg-ink/75 backdrop-blur-xl" : "border-b border-transparent"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {nav.map((n) => {
            const active = path?.startsWith(n.href);
            return (
              <Link key={n.href} href={n.href} className={`rounded-full px-3.5 py-2 text-sm transition-colors ${active ? "bg-white/10 text-white" : "text-mist hover:text-white"}`}>
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/contact/" className="btn-primary hidden !py-2 !px-4 text-sm sm:inline-flex">
            Start a project <Icon name="arrow" className="h-4 w-4" />
          </Link>
          <button
            type="button" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-white md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 h-0.5 w-4 bg-current transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-0.5 w-4 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-0.5 w-4 bg-current transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-line px-5 pb-6 pt-3 md:hidden">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="block border-b border-line py-3.5 text-lg text-white">{n.label}</Link>
          ))}
          <Link href="/contact/" className="btn-primary mt-5 w-full justify-center">Start a project</Link>
        </nav>
      )}
    </header>
  );
}
