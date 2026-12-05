"use client";
import { useState } from "react";
import { site } from "@/lib/site";
import Link from "next/link";
import { Icon } from "./Icon";

const types = ["Website", "Web app / SaaS", "AI product / agent", "Mobile app", "UI/UX design", "Automation", "Improve existing product", "Something else"];
const stages = ["Just an idea", "Have designs / spec", "Partly built", "Live product"];
const budgets = ["Under $2k", "$2k – $10k", "$10k – $30k", "$30k+", "Not sure yet"];

export function ContactForm() {
  const [picked, setPicked] = useState<string[]>([]);
  const [stage, setStage] = useState(stages[0]);
  const [budget, setBudget] = useState(budgets[4]);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("website")) return; // honeypot
    const payload = {
      name: String(fd.get("name") || ""), email: String(fd.get("email") || ""), company: String(fd.get("company") || ""),
      types: picked, stage, budget, timeline: String(fd.get("timeline") || ""), message: String(fd.get("message") || ""),
      consent: { given: fd.get("consent") === "on", at: new Date().toISOString(), policy: `privacy-policy ${site.legal.effectiveDate}` },
      marketing: fd.get("marketing") === "on",
    };
    setState("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error(String(res.status));
      setState("done");
    } catch {
      // Fallback when the API isn't deployed yet: open the visitor's email app with the brief filled in.
      const body = `Name: ${payload.name}\nEmail: ${payload.email}\nCompany: ${payload.company}\nProject: ${payload.types.join(", ")}\nStage: ${payload.stage}\nBudget: ${payload.budget}\nTimeline: ${payload.timeline}\n\n${payload.message}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`New project: ${payload.name}`)}&body=${encodeURIComponent(body)}`;
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div className="card p-10 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-lime text-black"><Icon name="check" className="h-6 w-6" /></span>
        <h2 className="mt-6 text-2xl font-semibold text-white">Brief received.</h2>
        <p className="mt-2 text-mist">Thanks! We&apos;ll reply {site.responseTime} to set up a call.</p>
      </div>
    );
  }

  const input = "w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-lime/60 focus:bg-white/[0.05]";
  const chip = (on: boolean) => `rounded-full border px-4 py-2 text-sm transition ${on ? "border-lime bg-lime text-black" : "border-line text-white/80 hover:border-white/30"}`;

  return (
    <form onSubmit={onSubmit} className="card space-y-8 p-6 sm:p-10">
      <fieldset>
        <legend className="mb-3 text-sm font-medium text-white">What do you need? <span className="text-mist">(pick any)</span></legend>
        <div className="flex flex-wrap gap-2">
          {types.map((t) => (
            <button type="button" key={t} aria-pressed={picked.includes(t)} className={chip(picked.includes(t))}
              onClick={() => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]))}>{t}</button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-sm font-medium text-white">Where are you starting from?</legend>
        <div className="flex flex-wrap gap-2">{stages.map((s) => <button type="button" key={s} aria-pressed={stage === s} className={chip(stage === s)} onClick={() => setStage(s)}>{s}</button>)}</div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className="mb-2 block text-sm text-mist">Your name *</span><input required name="name" autoComplete="name" className={input} placeholder="Jane Doe" /></label>
        <label className="block"><span className="mb-2 block text-sm text-mist">Email *</span><input required type="email" name="email" autoComplete="email" className={input} placeholder="jane@company.com" /></label>
        <label className="block"><span className="mb-2 block text-sm text-mist">Company</span><input name="company" autoComplete="organization" className={input} placeholder="Optional" /></label>
        <label className="block"><span className="mb-2 block text-sm text-mist">Ideal timeline</span><input name="timeline" className={input} placeholder="e.g. Launch by March" /></label>
      </div>
      <fieldset>
        <legend className="mb-3 text-sm font-medium text-white">Budget range</legend>
        <div className="flex flex-wrap gap-2">{budgets.map((b) => <button type="button" key={b} aria-pressed={budget === b} className={chip(budget === b)} onClick={() => setBudget(b)}>{b}</button>)}</div>
      </fieldset>
      <label className="block"><span className="mb-2 block text-sm text-mist">Tell us about the project *</span>
        <textarea required name="message" rows={6} className={input} placeholder="What are you building or improving? Who is it for? Any links, designs or references?" />
      </label>
      <div className="space-y-3 rounded-xl border border-line bg-white/[0.02] p-4 text-sm text-mist">
        <label className="flex items-start gap-3">
          <input required type="checkbox" name="consent" className="mt-0.5 h-5 w-5 shrink-0 accent-[#d4ff3a]" />
          <span>I have read the <Link href="/privacy/" className="text-white underline underline-offset-4">Privacy Policy</Link> and agree to {site.name} using my details to respond to this enquiry and prepare a proposal. I can withdraw consent any time. *</span>
        </label>
        <label className="flex items-start gap-3">
          <input type="checkbox" name="marketing" className="mt-0.5 h-5 w-5 shrink-0 accent-[#d4ff3a]" />
          <span>Optional: send me occasional insights and updates. Unsubscribe any time.</span>
        </label>
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-mist">We reply {site.responseTime}. Your details stay private — NDA on request. By sending you accept our <Link href="/terms/" className="underline">Terms</Link>.</p>
        <button type="submit" disabled={state === "sending"} className="btn-primary shrink-0 whitespace-nowrap disabled:opacity-60">
          {state === "sending" ? "Sending…" : "Send brief"} <Icon name="arrow" className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
