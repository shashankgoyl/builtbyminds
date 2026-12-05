import { JsonLd } from "@/components/JsonLd";
import { LegalPage, whoWeAre } from "@/components/LegalPage";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "How BuiltByMinds collects, uses, stores and protects personal data under India's Digital Personal Data Protection Act, 2023, the DPDP Rules, 2025, the GDPR and US state privacy laws.",
  path: "/privacy/",
});

const L = site.legal;
const G = L.grievanceOfficer;

export default function Privacy() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Privacy Policy", path: "/privacy/" }])} />
      <LegalPage
        title="Privacy Policy"
        path="/privacy/"
        intro="Plain-language explanation of what personal data we collect, why, how long we keep it, who we share it with, and the rights you have over it."
        sections={[
          {
            h: "Who we are",
            blocks: [
              `This website, ${site.url.replace("https://", "")} (the **Website**), is operated by ${whoWeAre()} (**${site.name}**, **we**, **us**).`,
              `For the purposes of India's Digital Personal Data Protection Act, 2023 (**DPDP Act**) and the Digital Personal Data Protection Rules, 2025 (**DPDP Rules**), we are the **Data Fiduciary** for the personal data described in this policy. For the EU/UK General Data Protection Regulation (**GDPR**), we are the **controller**.`,
              "This policy also meets the requirement under the Information Technology Act, 2000 and the rules made under it to publish a privacy policy.",
              { note: `**Summary:** we only collect what you choose to send us (mainly through the contact form or email), we use it to respond to you and deliver projects, we never sell it, and you can ask us to access, correct or delete it at any time by writing to [${G.email}](mailto:${G.email}).` },
            ],
          },
          {
            h: "Scope",
            blocks: [
              "This policy covers personal data we process when you visit the Website, contact us, request a quote, or become a client. It does not cover personal data we process **on behalf of our clients** inside software we build for them — in that case the client is the Data Fiduciary/controller and we act as their Data Processor under a separate written agreement.",
            ],
          },
          {
            h: "Personal data we collect",
            blocks: [
              {
                table: {
                  head: ["Category", "Examples", "Source"],
                  rows: [
                    ["Contact details", "Name, email address, company name, phone/WhatsApp number (if you share it)", "You, via the contact form, email or messaging"],
                    ["Project information", "Project type, stage, budget range, timeline, your message and any files or links you send", "You"],
                    ["Consent record", "That you agreed to this policy, the date and time, and the policy version", "Generated when you submit the form"],
                    ["Communications", "Emails, call notes and meeting records relating to your enquiry or project", "You and us"],
                    ["Client & billing data", "Billing name and address, GSTIN, invoices and payment records", "You, when you become a client"],
                    ["Technical data", "IP address, browser type, device, pages visited, approximate location (country/city), date and time — collected in aggregated or short-lived logs", "Automatically, through our hosting provider"],
                  ],
                },
              },
              "We do **not** intentionally collect sensitive information such as financial account numbers, health data, biometric data, government ID numbers or passwords through the Website. Please do not send such data in the contact form.",
            ],
          },
          {
            h: "Why we use your data (purposes and legal basis)",
            blocks: [
              {
                table: {
                  head: ["Purpose", "Basis under the DPDP Act", "Basis under the GDPR"],
                  rows: [
                    ["Replying to your enquiry and preparing a proposal or quote", "Your consent (s. 6) and the purpose for which you voluntarily provided the data (s. 7(a))", "Steps taken at your request before a contract; legitimate interests"],
                    ["Delivering, invoicing and supporting a project", "The purpose you provided it for (s. 7(a)); consent", "Performance of a contract"],
                    ["Keeping accounting, tax (GST) and legal records", "Compliance with law (s. 7)", "Legal obligation"],
                    ["Keeping the Website secure, preventing spam and abuse, fixing errors", "Legitimate uses permitted by s. 7; reasonable security safeguards", "Legitimate interests"],
                    ["Understanding aggregated Website usage to improve it", "Consent (where required) or anonymised data", "Legitimate interests"],
                    ["Sending occasional updates or insights (only if you opt in)", "Consent — you can withdraw any time", "Consent"],
                  ],
                },
              },
              "We will not use your personal data for a new, unrelated purpose without telling you and, where required, asking for your consent again.",
            ],
          },
          {
            h: "Consent and how to withdraw it",
            blocks: [
              "When you submit the contact form you are asked to tick a box confirming that you have read this policy and agree to us processing your data for the purposes above. The form will not submit without it.",
              `You may **withdraw your consent at any time**, as easily as you gave it, by emailing [${G.email}](mailto:${G.email}) or replying "withdraw consent" to any email from us. Withdrawal does not affect processing that already happened, and we may still keep data that the law requires us to retain (for example, invoices). After withdrawal we will stop processing and erase the data within a reasonable time unless a legal obligation requires otherwise.`,
            ],
          },
          {
            h: "Who we share data with",
            blocks: [
              "We **do not sell, rent or trade** personal data, and we do not share it for cross-context behavioural advertising. We share it only with service providers (Data Processors) that help us run the business, under contracts requiring them to protect it and use it only on our instructions:",
              {
                table: {
                  head: ["Provider type", "Example", "Why"],
                  rows: [
                    ["Website hosting, CDN & security", "Cloudflare, Inc.", "Serving the Website, blocking attacks, anonymous traffic statistics"],
                    ["Transactional email", "Resend (Plus Five Five, Inc.)", "Delivering contact-form submissions to our inbox"],
                    ["Email, documents & calendar", "Our business email/workspace provider", "Communicating with you and storing project documents"],
                    ["Payments (clients only)", "Banks and payment gateways (e.g. Razorpay, Stripe, Wise)", "Receiving payments and issuing invoices"],
                    ["Accounting & legal", "Chartered accountants, auditors, lawyers", "Tax filings, audits and legal advice"],
                  ],
                },
              },
              "We may also disclose data where required by law, court order or a lawful request from a government authority, or to protect our legal rights. If our business is merged or transferred, data may pass to the successor, who must honour this policy.",
            ],
          },
          {
            h: "International transfers",
            blocks: [
              "Some of our providers store or process data outside India (for example in the United States or the European Union). We transfer data only to countries not restricted by the Government of India under section 16 of the DPDP Act. Where the GDPR applies, we rely on adequacy decisions or the European Commission's Standard Contractual Clauses offered by those providers.",
            ],
          },
          {
            h: "How long we keep data",
            blocks: [
              {
                list: [
                  "**Enquiries that don't become projects:** up to 24 months from our last contact, then erased — earlier if you ask.",
                  "**Client and project records:** for the duration of the engagement and up to 3 years after it ends, to provide support and handle warranty or disputes.",
                  "**Invoices, contracts and accounting records:** for the period required by Indian tax and company law (generally 8 years).",
                  "**Server and security logs:** typically up to 1 year, consistent with the DPDP Rules' minimum log-retention requirement, unless needed longer to investigate an incident.",
                ],
              },
              "When the purpose is served and no law requires us to keep the data, we erase it. Where the DPDP Rules require it, we will notify you at least 48 hours before erasing data held because you have not engaged with us for an extended period, so you can log in or contact us to keep it.",
            ],
          },
          {
            h: "How we protect data",
            blocks: [
              "We use reasonable security safeguards appropriate to the data, including:",
              { list: ["HTTPS/TLS encryption for all Website traffic", "Access limited to people who need it, protected by strong passwords and two-factor authentication", "Reputable providers with recognised security certifications", "Logging and monitoring of access to systems holding personal data", "Contracts requiring our processors to protect data and report incidents"] },
              "No system is perfectly secure. If a personal data breach occurs, we will inform affected people without delay, and the Data Protection Board of India (and, where applicable, other regulators) within the time limits set by law, describing what happened, the likely impact and what we are doing about it.",
            ],
          },
          {
            h: "Your rights",
            blocks: [
              "**Under the DPDP Act (India)** you have the right to:",
              {
                list: [
                  "obtain a summary of the personal data we hold about you and the processing activities, and the identities of those we have shared it with;",
                  "have inaccurate or misleading data corrected, incomplete data completed, and data updated;",
                  "have your data erased when it is no longer needed for the purpose or you withdraw consent (unless the law requires us to keep it);",
                  "withdraw consent at any time;",
                  "have your grievances addressed by our Grievance Officer; and",
                  "nominate another person to exercise these rights on your behalf in the event of your death or incapacity.",
                ],
              },
              "**Under the GDPR (EU/UK)** you also have the right to data portability, to restrict processing, to object to processing based on legitimate interests, and to complain to your local supervisory authority.",
              "**Under US state privacy laws (such as California's CCPA/CPRA)** you may request to know, access, correct and delete your personal information. We do not sell or \"share\" personal information as those laws define it, and we do not use sensitive personal information. We will not discriminate against you for exercising your rights.",
              `**How to exercise them:** email [${G.email}](mailto:${G.email}) from the address you used with us, or tell us how to verify your identity. We will acknowledge your request and respond within ${L.grievanceDays} days. There is no fee.`,
            ],
          },
          {
            h: "Grievance Officer",
            blocks: [
              "In accordance with the DPDP Act and DPDP Rules and the Information Technology Act, 2000, the contact details of the person who answers questions about the processing of your personal data are:",
              { note: `**${G.name}**, ${site.name}\n${L.registeredAddress}\nEmail: [${G.email}](mailto:${G.email})\nWe respond to grievances within ${L.grievanceDays} days.` },
              "If you are not satisfied with our response, you may approach the Data Protection Board of India once you have used our grievance process, as provided in the DPDP Act.",
            ],
          },
          {
            h: "Children",
            blocks: [
              "The Website and our services are intended for businesses and adults. We do not knowingly collect personal data from anyone under 18 years of age. If you believe a child has sent us personal data, contact us and we will delete it. We do not track, behaviourally monitor or target advertising at children.",
            ],
          },
          {
            h: "Cookies and analytics",
            blocks: [
              "We keep tracking to a minimum. The Website does not use advertising or cross-site tracking cookies. Details are in our [Cookie Policy](/cookies/).",
            ],
          },
          {
            h: "Third-party links",
            blocks: ["The Website may link to other sites (for example LinkedIn or GitHub). Their privacy practices are their own; please read their policies."],
          },
          {
            h: "Changes to this policy",
            blocks: ["We may update this policy as our services or the law change. The effective date at the top will change, and for significant changes we will notify clients and people who have given us consent by email before the change takes effect."],
          },
          {
            h: "Contact",
            blocks: [`Questions about this policy: [${G.email}](mailto:${G.email}). General enquiries: [${site.email}](mailto:${site.email}).`],
          },
        ]}
      />
    </>
  );
}
