import { ogImages, pageMetadata } from "@/lib/seo";
import {
  PageHero,
  Section,
  SectionHeading,
  Team,
  Stages,
  TextLink,
  Closing,
} from "@/components/editorial/Shared";
export const metadata = pageMetadata(
  "About us",
  "Meet the founder-led team behind Quantara Labs, a Sri Lankan business systems and automation consultancy.",
  "/about",
  ogImages.sme,
);
export default function About() {
  return (
    <>
      <PageHero
        label="About Quantara Labs · Sri Lanka"
        title="A founder-led business systems and automation consultancy."
        description="Quantara Labs works directly with business owners and teams, understanding their operational challenges before recommending technology."
      />
      <Section>
        <div className="editorial-grid">
          <div>
            <span className="eyebrow">Why we exist</span>
            <h2>Growing businesses deserve engineering clarity.</h2>
          </div>
          <div>
            <p className="lead">
              Businesses often outgrow their spreadsheets, manual handovers and
              disconnected software. We want to make the work itself easier, not
              add another tool for its own sake.
            </p>
            <TextLink href="/approach">Read our approach</TextLink>
          </div>
        </div>
      </Section>
      <Section tone="paper">
        <SectionHeading
          label="Our people"
          title="Direct, founder-led accountability."
          description="Technology, operational planning and growth marketing come together under Quantara Labs."
        />
        <Team />
      </Section>
      <Section>
        <SectionHeading
          label="How we work"
          title="Understand first. Then implement."
        />
        <Stages />
        <TextLink href="/approach">Our full approach</TextLink>
      </Section>
      <Section tone="paper">
        <div className="grid-2">
          <div>
            <span className="eyebrow">Our associated division</span>
            <h2>Quantara Social.</h2>
          </div>
          <div>
            <p>
              Growth and marketing complement our business systems work. Explore
              the associated Quantara Social offering separately.
            </p>
            <TextLink href="/social">Explore Quantara Social</TextLink>
          </div>
        </div>
      </Section>
      <Closing />
    </>
  );
}
