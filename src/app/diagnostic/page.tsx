import { ogImages, pageMetadata } from "@/lib/seo";
import {
  PageHero,
  Section,
  SectionHeading,
  Report,
  FAQ,
  Closing,
  CTA,
} from "@/components/editorial/Shared";
export const metadata = pageMetadata(
  "Business Diagnostic and process assessment",
  "Start with a free introductory discovery call and scope a business process diagnostic where useful.",
  "/diagnostic",
  ogImages.diagnostic,
);
export default function Diagnostic() {
  return (
    <>
      <PageHero
        label="Quantara Business Diagnostic"
        title="Get a clear operational blueprint before you invest in software."
        description="Start with a free discovery call. Where deeper investigation is useful, we agree a separately scoped diagnostic engagement to review your operations."
      />
      <Section>
        <div className="grid-2">
          <div>
            <span className="eyebrow">Diagnostic scope</span>
            <h2>What a diagnostic can cover.</h2>
            <p className="lead">
              Understand how your work flows, identify bottlenecks and
              prioritize the changes that make sense for your business.
            </p>
          </div>
          <Report />
        </div>
      </Section>
      <Section tone="paper">
        <SectionHeading
          label="Illustrative deliverable"
          title="A practical roadmap, not a sales pitch."
        />
        <div className="report">
          <div className="mono">
            Sample diagnostic report · Illustrative only
          </div>
          <div className="list-rows" style={{ marginTop: 20 }}>
            {[
              [
                "Current state",
                "Orders and enquiries are collected across chat, email and spreadsheets.",
              ],
              [
                "Opportunity",
                "Consolidate approved intake and establish ownership.",
              ],
              [
                "Priority",
                "Validate existing integrations before building new software.",
              ],
              [
                "Next step",
                "Agree scope, implementation plan and commercial terms.",
              ],
            ].map(([a, b]) => (
              <div className="list-row" key={a}>
                <h3>{a}</h3>
                <p>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section>
        <div className="grid-2">
          <div>
            <h2>
              Built for owners and operations leads who want clarity first.
            </h2>
            <p className="lead">
              If your team is juggling spreadsheets, manual approvals or
              disconnected tools, let’s discuss the process before changing
              technology.
            </p>
          </div>
          <div className="actions">
            <CTA />
          </div>
        </div>
      </Section>
      <FAQ
        items={[
          [
            "Is the discovery call free?",
            "Yes. The initial conversation is free. A deeper diagnostic, if useful, is scoped separately.",
          ],
          [
            "How long does a diagnostic take?",
            "Timing depends on the process, systems and people involved; we agree scope and schedule before starting.",
          ],
          [
            "Do I need to commit to implementation?",
            "No. We discuss recommendations and next steps before you decide whether to proceed.",
          ],
        ]}
      />
      <Closing />
    </>
  );
}
