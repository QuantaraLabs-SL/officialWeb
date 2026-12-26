import { ogImages, pageMetadata } from "@/lib/seo";
import { stages } from "@/content/site";
import {
  PageHero,
  Section,
  SectionHeading,
  Stages,
  TextLink,
  Closing,
} from "@/components/editorial/Shared";
export const metadata = pageMetadata(
  "Our approach to business systems",
  "Understand the business, optimize processes, automate, build and improve.",
  "/approach",
  ogImages.sme,
);
export default function Approach() {
  return (
    <>
      <PageHero
        label="Our approach"
        title="Fix the workflow first. Build only what the business actually needs."
        description="Every engagement follows connected stages, so technology fits the way your business operates."
      />
      <Section>
        <Stages detailed />
      </Section>
      <Section tone="paper">
        <div className="editorial-grid">
          <div>
            <span className="eyebrow">From discovery to delivery</span>
            <h2>Clear stages, tangible outputs.</h2>
          </div>
          <div className="list-rows">
            {stages.map((s) => (
              <div className="list-row" key={s.name}>
                <h3>{s.name}</h3>
                <div>
                  <p>{s.text}</p>
                  <p style={{ marginTop: 7 }}>
                    <strong>Output:</strong> {s.output}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section>
        <SectionHeading
          title="Not ready for a full build?"
          description={
            <>
              <p>
                A Business Diagnostic can help you understand your workflow and
                prioritize what to improve before committing to implementation.
              </p>
              <TextLink href="/diagnostic">
                Explore Business Diagnostic
              </TextLink>
            </>
          }
        />
      </Section>
      <Closing />
    </>
  );
}
