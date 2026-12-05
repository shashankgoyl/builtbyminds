import { JsonLd } from "@/components/JsonLd";
import { LegalPage } from "@/components/LegalPage";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Cookie Policy",
  description: "Which cookies and similar technologies the BuiltByMinds website uses. No advertising or cross-site tracking cookies.",
  path: "/cookies/",
});

export default function Cookies() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Cookie Policy", path: "/cookies/" }])} />
      <LegalPage
        title="Cookie Policy"
        path="/cookies/"
        intro="Short version: no advertising cookies, no cross-site tracking, and no cookie banner needed to read this site."
        sections={[
          {
            h: "What cookies are",
            blocks: ["Cookies are small text files a website stores in your browser. Similar technologies include local storage and tracking pixels. This policy explains which of these the Website uses and why. It forms part of our [Privacy Policy](/privacy/)."],
          },
          {
            h: "What we use",
            blocks: [
              {
                table: {
                  head: ["Name / technology", "Provider", "Purpose", "Type & duration"],
                  rows: [
                    ["__cf_bm, cf_clearance (only if set)", "Cloudflare", "Bot protection and security — distinguishes people from automated attacks", "Strictly necessary · 30 min to 1 year"],
                    ["Cloudflare Web Analytics (if enabled)", "Cloudflare", "Counts page views anonymously. Uses **no cookies** and does not identify or follow you across sites", "Cookieless"],
                  ],
                },
              },
              "Strictly necessary cookies are required for the Website to be delivered securely, so they do not need consent. We do **not** use advertising, retargeting, social-media tracking or cross-site profiling cookies.",
            ],
          },
          {
            h: "If this changes",
            blocks: ["If we ever add non-essential cookies (for example marketing analytics or a third-party chat widget), we will update this page first and ask for your consent through a clear banner before setting them, with an equally easy option to refuse."],
          },
          {
            h: "Managing cookies",
            blocks: ["You can block or delete cookies in your browser settings. Blocking strictly necessary cookies may cause security checks to appear more often but will not stop you from reading the Website."],
          },
          {
            h: "Contact",
            blocks: [`Questions: [${site.legal.grievanceOfficer.email}](mailto:${site.legal.grievanceOfficer.email}).`],
          },
        ]}
      />
    </>
  );
}
