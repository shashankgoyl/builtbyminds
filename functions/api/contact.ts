/**
 * Cloudflare Pages Function → POST /api/contact
 *
 * 1. Saves every project brief to Supabase (table `public.leads`, see supabase/migrations).
 * 2. Optionally emails it to you through Resend, if RESEND_* variables are set.
 *
 * Environment variables (Cloudflare Pages → Settings → Variables and secrets):
 *   SUPABASE_URL        https://<project-ref>.supabase.co
 *   SUPABASE_ANON_KEY   the project's anon / publishable key (safe: RLS only allows inserting leads)
 *   RESEND_API_KEY      optional, re_xxx
 *   CONTACT_TO          optional, where to email briefs
 *   CONTACT_FROM        optional, e.g. "BuiltByMinds <website@yourdomain.com>" (domain verified in Resend)
 */
interface Env {
  SUPABASE_URL?: string;
  SUPABASE_ANON_KEY?: string;
  RESEND_API_KEY?: string;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
}

type Payload = {
  name?: string; email?: string; company?: string; types?: string[]; stage?: string; budget?: string;
  timeline?: string; message?: string; marketing?: boolean;
  consent?: { given?: boolean; at?: string; policy?: string };
};

// Public project settings. The publishable key is safe to ship: Row Level Security only lets it INSERT leads.
// Cloudflare environment variables with the same names override these.
const DEFAULT_SUPABASE_URL = "https://zucjhsguvrugoysbujal.supabase.co";
const DEFAULT_SUPABASE_ANON_KEY = "sb_publishable_QSJK40GT9v3_Z1RXeV8vwA_D0lqlkwH";

const str = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);
const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { "content-type": "application/json" } });

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  let d: Payload;
  try { d = await request.json(); } catch { return json({ ok: false, error: "Invalid JSON" }, 400); }

  const lead = {
    name: str(d.name, 200),
    email: str(d.email, 320).toLowerCase(),
    company: str(d.company, 200) || null,
    project_types: (Array.isArray(d.types) ? d.types : []).slice(0, 12).map((t) => str(t, 60)),
    stage: str(d.stage, 100) || null,
    budget: str(d.budget, 100) || null,
    timeline: str(d.timeline, 200) || null,
    message: str(d.message, 5000),
    consent_given: d.consent?.given === true,
    consent_at: new Date().toISOString(), // server time is the authoritative consent record
    consent_policy: str(d.consent?.policy, 200) || null,
    marketing_opt_in: d.marketing === true,
    source_page: str(request.headers.get("referer"), 500) || null,
    country: str(request.headers.get("cf-ipcountry"), 8) || null,
    user_agent: str(request.headers.get("user-agent"), 500) || null,
  };

  if (!lead.consent_given) return json({ ok: false, error: "Consent required" }, 422);
  if (!lead.name || !lead.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return json({ ok: false, error: "Missing fields" }, 422);

  let stored = false;
  let emailed = false;

  // 1) Supabase
  const sbUrl = (env.SUPABASE_URL || DEFAULT_SUPABASE_URL).replace(/\/$/, "");
  const sbKey = env.SUPABASE_ANON_KEY || DEFAULT_SUPABASE_ANON_KEY;
  if (sbUrl && sbKey) {
    const res = await fetch(`${sbUrl}/rest/v1/leads`, {
      method: "POST",
      headers: {
        apikey: sbKey,
        Authorization: `Bearer ${sbKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(lead),
    });
    stored = res.ok;
    if (!res.ok) console.error("Supabase insert failed", res.status, await res.text());
  }

  // 2) Email notification (optional)
  if (env.RESEND_API_KEY && env.CONTACT_TO && env.CONTACT_FROM) {
    const rows = [["Name", lead.name], ["Email", lead.email], ["Company", lead.company], ["Project", lead.project_types.join(", ")],
      ["Stage", lead.stage], ["Budget", lead.budget], ["Timeline", lead.timeline], ["Country", lead.country],
      ["Consent", `Yes — ${lead.consent_at} (${lead.consent_policy ?? ""})`], ["Marketing opt-in", lead.marketing_opt_in ? "Yes" : "No"],
      ["Saved to database", stored ? "Yes" : "No"]]
      .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td>${esc(v)}</td></tr>`).join("");
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: env.CONTACT_FROM, to: [env.CONTACT_TO], reply_to: lead.email,
        subject: `New project brief — ${lead.name}`,
        html: `<h2>New project brief</h2><table>${rows}</table><p style="white-space:pre-wrap">${esc(lead.message)}</p>`,
      }),
    });
    emailed = res.ok;
  }

  if (stored || emailed) return json({ ok: true, stored, emailed });
  return json({ ok: false, error: "Could not save your brief" }, 502);
};
