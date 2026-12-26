import { ogImages, pageMetadata } from "@/lib/seo";
import {
  PageHero,
  Section,
  SectionHeading,
  CTA,
  TextLink,
} from "@/components/editorial/Shared";
import { GrowthForm } from "./GrowthForm";
export const metadata = pageMetadata(
  "Quantara Social",
  "Growth and marketing services associated with Quantara Labs.",
  "/social",
  ogImages.services,
);
export default function Social() {
  return (
    <>
      <PageHero
        label="Quantara Social"
        title="Grow what you've built."
        description="The associated growth and marketing division helps businesses develop their brand, online presence and customer acquisition."
        cta={false}
      />
      <Section>
        <SectionHeading title="Marketing built around your business." />
        <div className="list-rows">
          {[
            [
              "Social media management",
              "Content planning and channel management.",
            ],
            [
              "Content marketing",
              "Develop useful content that supports customer conversations.",
            ],
            [
              "Paid advertising",
              "Campaign planning, testing and performance review.",
            ],
            [
              "Search engine optimization",
              "Improve discoverability through useful content and technical foundations.",
            ],
            [
              "Branding and identity",
              "Clarify how customers recognize and understand your business.",
            ],
          ].map(([a, b]) => (
            <div className="list-row" key={a}>
              <h3>{a}</h3>
              <p>{b}</p>
            </div>
          ))}
        </div>
        <div className="actions">
          <CTA href="#growth-enquiry">Discuss your marketing needs</CTA>
          <TextLink href="/about">About Quantara Labs</TextLink>
        </div>
      </Section>
      <Section>
        <div id="growth-enquiry" className="contact-layout">
          <div>
            <h2>Start with a conversation.</h2>
            <p className="lead">
              Share your current marketing activity and what you want to
              achieve.
            </p>
            <TextLink href="/contact?service=social">
              Request a general discovery call instead
            </TextLink>
          </div>
          <GrowthForm />
        </div>
      </Section>
    </>
  );
}
