/**
 * Cloudflare Pages Function → POST /api/contact
 * Emails each project brief to you via Resend (https://resend.com — free tier is enough).
 * Set these in Cloudflare Pages → Settings → Environment variables:
 *   RESEND_API_KEY   re_xxx
 *   CONTACT_TO       hello@builtbyminds.com
 *   CONTACT_FROM     BuiltByMinds <website@builtbyminds.com>   (a domain verified in Resend)
 */
interface Env { RESEND_API_KEY: string; CONTACT_TO: string; CONTACT_FROM: string }

const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!)).slice(0, 5000);

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  let d: Record<string, unknown>;
  try { d = await request.json(); } catch { return json({ ok: false, error: "Invalid JSON" }, 400); }

  const email = String(d.email || "");
  const consent = d.consent as { given?: boolean; at?: string; policy?: string } | undefined;
  if (!consent?.given) return json({ ok: false, error: "Consent required" }, 422);
  if (!d.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !d.message) return json({ ok: false, error: "Missing fields" }, 422);
  if (!env.RESEND_API_KEY) return json({ ok: false, error: "Email not configured" }, 503);

  const rows = [["Name", d.name], ["Email", email], ["Company", d.company], ["Project", (d.types as string[] | undefined)?.join(", ")], ["Stage", d.stage], ["Budget", d.budget], ["Timeline", d.timeline], ["Consent", `Yes — ${consent.at} (${consent.policy})`], ["Marketing opt-in", d.marketing ? "Yes" : "No"]]
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td>${esc(v)}</td></tr>`).join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.CONTACT_FROM, to: [env.CONTACT_TO], reply_to: email,
      subject: `New project brief — ${esc(d.name)}`,
      html: `<h2>New project brief</h2><table>${rows}</table><p style="white-space:pre-wrap">${esc(d.message)}</p>`,
    }),
  });
  return res.ok ? json({ ok: true }) : json({ ok: false, error: "Send failed" }, 502);
};

const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { "content-type": "application/json" } });
