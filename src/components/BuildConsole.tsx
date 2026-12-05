"use client";
import { useEffect, useState } from "react";

const jobs = [
  { cmd: "build saas --mvp --billing", out: ["✓ auth & teams", "✓ stripe subscriptions", "✓ admin dashboard", "→ deployed to edge"] },
  { cmd: "build ai-agent --support --whatsapp", out: ["✓ RAG over your docs", "✓ CRM + ticket tools", "✓ human approval step", "→ live on WhatsApp"] },
  { cmd: "improve website --speed --seo", out: ["✓ Core Web Vitals: green", "✓ schema + sitemap", "✓ redesign shipped", "→ zero downtime"] },
  { cmd: "build mobile-app --ios --android", out: ["✓ one codebase", "✓ payments & push", "✓ offline sync", "→ submitted to stores"] },
];

export function BuildConsole() {
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState("");
  const [lines, setLines] = useState(0);

  useEffect(() => {
    const job = jobs[i];
    let c = 0, l = 0;
    setTyped(""); setLines(0);
    const t = setInterval(() => {
      if (c < job.cmd.length) { c++; setTyped(job.cmd.slice(0, c)); return; }
      if (l < job.out.length) { l++; setLines(l); return; }
    }, 55);
    const lineT = setInterval(() => { if (c >= job.cmd.length && l < job.out.length) { l++; setLines(l); } }, 420);
    const next = setTimeout(() => setI((x) => (x + 1) % jobs.length), job.cmd.length * 55 + 4200);
    return () => { clearInterval(t); clearInterval(lineT); clearTimeout(next); };
  }, [i]);

  const job = jobs[i];
  return (
    <div className="card overflow-hidden !rounded-2xl shadow-[0_40px_120px_-30px_rgba(124,58,237,0.45)]" aria-label="Example builds">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-white/15" /><span className="h-3 w-3 rounded-full bg-white/15" /><span className="h-3 w-3 rounded-full bg-lime/80" />
        <span className="ml-3 font-mono text-xs text-mist">builtbyminds — studio</span>
      </div>
      <div className="min-h-[15.5rem] p-5 font-mono text-[13px] leading-7">
        <p className="text-white"><span className="text-lime">❯</span> {typed}<span className="caret">&nbsp;</span></p>
        {job.out.slice(0, lines).map((o) => (
          <p key={o} className={o.startsWith("→") ? "text-cyan" : "text-mist"}>{o}</p>
        ))}
      </div>
      <div className="flex gap-1.5 border-t border-line px-5 py-3">
        {jobs.map((_, k) => <span key={k} className={`h-1 flex-1 rounded-full transition-colors ${k === i ? "bg-lime" : "bg-white/10"}`} />)}
      </div>
    </div>
  );
}
