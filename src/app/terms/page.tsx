import { pageMetadata } from "@/lib/seo";
import { Section } from "@/components/editorial/Shared";
export const metadata = pageMetadata(
  "Website information and terms",
  "Information about using the Quantara Labs website and engaging our services.",
  "/terms",
);
export default function Terms() {
  return (
    <Section>
      <div className="prose">
        <span className="eyebrow">Website information</span>
        <h1>Terms of use.</h1>
        <p>
          This is a draft website information notice for business review before
          publication.
        </p>
        <h2>Website information</h2>
        <p>
          The website provides general information about Quantara Labs, its
          services and illustrative examples. Project demonstrations are not a
          guarantee of results or a fixed scope of work.
        </p>
        <h2>Project engagements</h2>
        <p>
          A discovery call does not commit either party to a project. Scope,
          deliverables, commercial terms, ownership and support are agreed
          separately before work begins.
        </p>
        <h2>External links</h2>
        <p>
          External websites have their own terms and privacy practices and are
          separate from this website.
        </p>
      </div>
    </Section>
  );
}
