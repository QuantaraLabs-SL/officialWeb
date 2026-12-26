import { ogImages, pageMetadata } from "@/lib/seo";
import {
  PageHero,
  Section,
  SectionHeading,
  ServicesList,
  Stages,
  Closing,
  TextLink,
} from "@/components/editorial/Shared";
export const metadata = pageMetadata(
  "Business systems and automation solutions",
  "Process optimization, workflow automation, custom software and ongoing technology support.",
  "/solutions",
  ogImages.sme,
);
export default function Solutions() {
  return (
    <>
      <PageHero
        label="Solutions"
        title="Fix the workflow first. Then build what fits."
        description="Quantara Labs improves business operations through process clarity, practical automation, custom software and ongoing support."
      />
      <Section>
        <ServicesList />
      </Section>
      <Section tone="paper">
        <SectionHeading
          label="A connected approach"
          title="One sequence, or start where your bottleneck is sharpest."
        />
        <Stages />
        <TextLink href="/approach">Read our approach</TextLink>
      </Section>
      <Closing />
    </>
  );
}
