import { JsonLd } from "@/components/JsonLd";
import { LegalPage, whoWeAre } from "@/components/LegalPage";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Terms of Service",
  description: "Terms for using the BuiltByMinds website and the general terms that apply to our software, website and AI development services. Governed by the laws of India.",
  path: "/terms/",
});

const L = site.legal;

export default function Terms() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Terms of Service", path: "/terms/" }])} />
      <LegalPage
        title="Terms of Service"
        path="/terms/"
        intro="The rules for using this website, and the general terms that apply when you work with us. Your signed proposal or contract adds the project-specific details."
        sections={[
          {
            h: "About these terms",
            blocks: [
              `These Terms of Service (**Terms**) are an agreement between you and ${whoWeAre()} (**${site.name}**, **we**, **us**). By using ${site.url.replace("https://", "")} (the **Website**) or engaging our services, you agree to these Terms. If you do not agree, please do not use the Website.`,
              "These Terms are an electronic record under the Information Technology Act, 2000 and the rules made under it, and do not require a physical or digital signature.",
              "If you accept these Terms on behalf of a company or other organisation, you confirm you are authorised to bind it, and \"you\" includes that organisation.",
            ],
          },
          {
            h: "Using the Website",
            blocks: [
              "You may browse the Website and share links to it. You agree not to:",
              {
                list: [
                  "use the Website for anything unlawful, fraudulent or harmful;",
                  "attempt to gain unauthorised access to, disrupt, overload or probe the security of the Website or its hosting;",
                  "submit false information, spam, malware or content that infringes anyone's rights through our forms;",
                  "copy, scrape or republish substantial parts of the Website's content or design for commercial use without our written permission (normal search-engine indexing and AI search citation are welcome).",
                ],
              },
              "Information on the Website — including descriptions of services, timelines and examples — is general and for information only. It is not an offer capable of acceptance, and it may change without notice. Only a written proposal or contract signed by both parties creates a binding commitment.",
            ],
          },
          {
            h: "Our services and how projects are agreed",
            blocks: [
              "We provide software, website, mobile app, AI product, design, automation, cloud and maintenance services. Each engagement is defined in a written proposal, statement of work (**SOW**) or contract (together, the **Project Agreement**) setting out scope, deliverables, milestones, timeline, fees and acceptance criteria.",
              "If anything in a signed Project Agreement conflicts with these Terms, **the Project Agreement prevails** for that project. Where the Project Agreement is silent, these Terms apply.",
            ],
          },
          {
            h: "Your responsibilities as a client",
            blocks: [
              {
                list: [
                  "Provide accurate information, timely feedback, approvals, content and access (accounts, credentials, APIs, brand assets) needed for the work. Delays on your side may move timelines.",
                  "Ensure you have the rights to all content, data, trademarks and materials you give us, and that our use of them as instructed will not infringe anyone's rights or break any law.",
                  "Where the software we build processes personal data of your users, you are responsible as the Data Fiduciary/controller for having a lawful basis, privacy notices and consents. We act as your Data Processor and will follow your documented instructions and reasonable security practices.",
                  "Review deliverables within the acceptance period in the Project Agreement (or 7 days if none is stated). Deliverables not rejected with specific reasons within that period are treated as accepted.",
                ],
              },
            ],
          },
          {
            h: "Changes to scope",
            blocks: ["Requests outside the agreed scope are handled as change requests. We will estimate the effect on cost and timeline in writing, and start only after you approve it."],
          },
          {
            h: "Fees, invoices and payment",
            blocks: [
              {
                list: [
                  "Fees, milestones and currency are set out in the Project Agreement. Unless stated otherwise, an advance is payable before work starts and the balance is payable against milestones.",
                  "Invoices are due within 7 days of issue unless the Project Agreement says otherwise.",
                  "Prices are exclusive of taxes. Applicable Goods and Services Tax (GST) is added for clients in India. Export of services to clients outside India is invoiced in line with GST law (including zero-rating where applicable). You bear bank, transfer and currency-conversion charges on your side.",
                  "If an invoice is overdue by more than 15 days, we may pause work and withhold delivery of source code and credentials until it is paid, after giving you written notice.",
                  "Third-party costs — hosting, domains, app-store fees, paid APIs or AI model usage, licences — are your responsibility unless the Project Agreement says they are included.",
                ],
              },
              "Cancellations and refunds are covered by our [Refund & Cancellation Policy](/refund-policy/).",
            ],
          },
          {
            h: "Intellectual property",
            blocks: [
              "**Your deliverables.** On receipt of full payment for a project, all rights, title and interest in the custom code, designs and other deliverables created specifically for you transfer to you. Until full payment, we grant you a limited licence to use delivered work for review and testing only.",
              "**Our pre-existing tools.** We may use our own pre-existing code, components, libraries, templates and know-how (**Background IP**). We keep ownership of Background IP and grant you a perpetual, worldwide, royalty-free, non-exclusive licence to use it as part of your deliverables.",
              "**Open-source and third-party components** are provided under their own licences, which you agree to follow. We will not knowingly include components whose licences would force you to publish your proprietary code, unless you agree in writing.",
              "**Portfolio.** Unless you tell us otherwise in writing or a confidentiality agreement prohibits it, we may mention your name and logo and show non-confidential screenshots of the work in our portfolio after launch.",
              `**Website content.** All content, branding, text, graphics and code on the Website belong to ${site.name} or its licensors and are protected by the Copyright Act, 1957, the Trade Marks Act, 1999 and other laws.`,
            ],
          },
          {
            h: "Confidentiality",
            blocks: ["Each party will keep the other's non-public business, technical and financial information confidential, use it only for the project, and protect it with reasonable care. This does not apply to information that is public, already known, independently developed, or that must be disclosed by law. These obligations continue for 3 years after the engagement ends (indefinitely for trade secrets and credentials). We are happy to sign your NDA before you share details."],
          },
          {
            h: "AI-assisted work",
            blocks: ["We may use AI tools to speed up design, coding and testing. All AI-assisted output is reviewed by our team, and the warranties and IP terms in these Terms apply to it in the same way. We do not put your confidential data into AI services that train on customer data. AI features we build for you can produce inaccurate output; you are responsible for deciding how they are used in your business, and we recommend human review for important decisions."],
          },
          {
            h: "Warranty",
            blocks: [
              "We will perform services with reasonable skill and care, in line with good industry practice. After launch, we will fix defects that cause deliverables to not work as specified in the Project Agreement, free of charge, during the warranty period stated there (30 days if none is stated).",
              "The warranty does not cover issues caused by changes made by anyone other than us, third-party services or platform changes, hosting you control, misuse, or new features. Except as stated here and to the extent permitted by law, the Website and services are provided \"as is\", without other warranties, express or implied.",
            ],
          },
          {
            h: "Limitation of liability",
            blocks: [
              "To the extent permitted by law: (a) neither party is liable for indirect, incidental, special or consequential losses, or loss of profits, revenue, data or goodwill; and (b) our total liability arising out of or relating to a project is limited to the fees you paid us for that project in the 12 months before the claim.",
              "Nothing in these Terms limits liability for fraud, wilful misconduct, or anything that cannot legally be limited.",
            ],
          },
          {
            h: "Indemnity",
            blocks: ["You agree to compensate us for reasonable losses and costs arising from claims by third parties that materials or instructions you provided infringe their rights or break the law, or from your use of the deliverables in breach of law."],
          },
          {
            h: "Termination",
            blocks: ["Either party may end a project by written notice if the other materially breaches these Terms or the Project Agreement and does not fix it within 15 days of being notified. Either party may also end a project for convenience as set out in the Project Agreement. On termination you pay for work done and costs committed up to the termination date, and we hand over the work paid for."],
          },
          {
            h: "Force majeure",
            blocks: ["Neither party is liable for delay or failure caused by events beyond its reasonable control, such as natural disasters, epidemics, war, government action, major internet or power outages, or failures of third-party platforms. Timelines will be extended accordingly."],
          },
          {
            h: "Governing law and disputes",
            blocks: [
              `These Terms and any Project Agreement are governed by the laws of India. The parties will first try to resolve any dispute through good-faith discussion for 30 days. If unresolved, the dispute will be referred to arbitration by a sole arbitrator appointed by mutual agreement under the Arbitration and Conciliation Act, 1996. The seat and venue of arbitration will be New Delhi, India, and the proceedings will be in English. Subject to this, ${L.jurisdiction} have exclusive jurisdiction.`,
              "Nothing prevents a party from seeking urgent interim relief from a competent court. If you are a consumer, you also keep any rights under the Consumer Protection Act, 2019 that cannot be excluded.",
            ],
          },
          {
            h: "General",
            blocks: [
              {
                list: [
                  "We are independent contractors; nothing creates a partnership, employment or agency.",
                  "Neither party may assign a project without the other's consent, except to a successor of its business.",
                  "If any part of these Terms is unenforceable, the rest remains in effect.",
                  "Not enforcing a right is not a waiver of it.",
                  "Notices must be in writing; email to the addresses each party has given is sufficient.",
                  "We may update these Terms. Changes apply from the effective date shown and do not affect signed Project Agreements already in progress.",
                ],
              },
            ],
          },
          {
            h: "Contact and grievances",
            blocks: [
              `Questions about these Terms: [${site.email}](mailto:${site.email}). Complaints about the Website or its content can be sent to our Grievance Officer, ${L.grievanceOfficer.name}, at [${L.grievanceOfficer.email}](mailto:${L.grievanceOfficer.email}), ${L.registeredAddress}. We acknowledge complaints promptly and aim to resolve them within ${L.grievanceDays} days.`,
            ],
          },
        ]}
      />
    </>
  );
}
