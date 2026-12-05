import { JsonLd } from "@/components/JsonLd";
import { LegalPage } from "@/components/LegalPage";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Refund & Cancellation Policy",
  description: "How cancellations, advances and refunds work for BuiltByMinds projects, retainers and care plans.",
  path: "/refund-policy/",
});

export default function Refunds() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Refund & Cancellation Policy", path: "/refund-policy/" }])} />
      <LegalPage
        title="Refund & Cancellation Policy"
        path="/refund-policy/"
        intro="We sell custom services, not boxed products, so refunds depend on how much work has been done. This page explains exactly how that works."
        sections={[
          {
            h: "Scope",
            blocks: ["This policy applies to all paid services from BuiltByMinds. If your signed Project Agreement has different cancellation or refund terms, those terms apply instead. It forms part of our [Terms of Service](/terms/)."],
          },
          {
            h: "Free consultation",
            blocks: ["Discovery calls, scoping and proposals are free. Nothing is payable until you accept a proposal and we issue an invoice."],
          },
          {
            h: "Fixed-scope projects",
            blocks: [
              {
                list: [
                  "**Cancel before work starts:** if you cancel in writing within 7 days of paying the advance and before we have started work, we refund the advance in full, minus any non-refundable third-party costs already incurred for you (e.g. domains, licences).",
                  "**Cancel after work starts:** you pay for work completed up to the cancellation date, calculated from the milestone plan or time spent at the rates in the proposal. If you have paid more than that, we refund the difference. If you have paid less, we invoice the balance.",
                  "**Completed and accepted milestones** are not refundable.",
                  "On cancellation we hand over all work you have paid for, including source code and design files.",
                ],
              },
            ],
          },
          {
            h: "Dedicated teams and monthly care plans",
            blocks: ["Monthly engagements can be cancelled with 15 days' written notice (or the notice period in your agreement). Fees for the current billing period are not refundable once work for that period has begun. Unused hours do not carry over or convert into refunds unless your agreement says so."],
          },
          {
            h: "If we fall short",
            blocks: ["If we fail to deliver what was agreed and do not fix it within a reasonable cure period after you tell us in writing, you may end the project and receive a refund of fees paid for the undelivered part. If we cancel a project for reasons on our side, we refund all fees paid for work not yet delivered."],
          },
          {
            h: "Third-party costs",
            blocks: ["Payments to third parties on your behalf — hosting, domains, app-store accounts, paid APIs, AI model usage, stock assets, software licences — are governed by those providers' policies and are generally not refundable by us."],
          },
          {
            h: "How refunds are paid",
            blocks: ["Approved refunds are paid to the original payment method or bank account within 7–10 business days of approval. Gateway, bank and currency-conversion charges levied by third parties may be deducted. GST credit notes are issued where applicable."],
          },
          {
            h: "How to request",
            blocks: [`Email [${site.email}](mailto:${site.email}) with your invoice number and reason. We acknowledge within 2 business days. If you're unhappy with the outcome, contact our Grievance Officer at [${site.legal.grievanceOfficer.email}](mailto:${site.legal.grievanceOfficer.email}).`],
          },
        ]}
      />
    </>
  );
}
