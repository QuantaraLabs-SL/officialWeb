import { ogImages, pageMetadata } from "@/lib/seo";
import {
  PageHero,
  Section,
  IndustryCards,
  Closing,
} from "@/components/editorial/Shared";
export const metadata = pageMetadata(
  "Industries we serve",
  "Business automation and custom software for retail, distribution, service businesses and growing SMEs.",
  "/industries",
  ogImages.retail,
);
export default function Industries() {
  return (
    <>
      <PageHero
        label="Industries we serve"
        title="Practical systems for businesses that run on daily operations."
        description="Whether you manage multi-branch stock, daily client bookings or a growing company out of spreadsheets, we help your team work with less friction."
      />
      <Section>
        <IndustryCards />
      </Section>
      <Closing title="Tell us how your business runs today." />
    </>
  );
}
