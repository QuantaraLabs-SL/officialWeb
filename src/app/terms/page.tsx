import { ogImages, pageMetadata } from "@/lib/seo";
import { Section } from "@/components/editorial/Shared";
export const metadata = pageMetadata(
  "Website information and terms",
  "Information about using the Quantara Labs website and engaging our services.",
  "/terms",
  ogImages.home,
);
export default function Terms() {
  return (
    <Section>
      <div className="prose">
        <span className="eyebrow">Website information · Draft for review</span>
        <h1>Terms of use.</h1>
        <p>
          This draft website notice is prepared for business and legal review
          before publication. It is not a statement of legal approval.
        </p>
        <h2>Website information</h2>
        <p>
          The website provides general information about Quantara Labs, its
          services and selected work. Project pages use screenshots from
          working software, demonstrations or live Quantara projects. Those
          examples are labelled by type and status. They are not a guarantee of
          results, a client case-study claim, or a fixed scope of work.
        </p>
        <h2>Project status</h2>
        <p>
          Selected work may include independent software projects,
          demonstrations, Quantara-owned ventures and live project websites.
          Each project page states its status. No quantitative business results
          are claimed on this website.
        </p>
        <h2>Project engagements</h2>
        <p>
          A discovery call does not commit either party to a project. The
          Business Diagnostic, where used, is separately scoped. Scope,
          deliverables, commercial terms, ownership and support are agreed
          separately before work begins.
        </p>
        <h2>Enquiries</h2>
        <p>
          Website forms are intended to start a conversation. Sending a form
          does not create a contract. If online delivery is unavailable, use
          the email or WhatsApp details on the contact page.
        </p>
        <h2>External links</h2>
        <p>
          External websites, including live project sites, have their own terms
          and privacy practices and are separate from this website.
        </p>
      </div>
    </Section>
  );
}
