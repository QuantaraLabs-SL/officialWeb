import { pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import { Section } from "@/components/editorial/Shared";
export const metadata = pageMetadata(
  "Privacy notice",
  "Information about website enquiries and local privacy preferences.",
  "/privacy",
);
export default function Privacy() {
  return (
    <Section>
      <div className="prose">
        <span className="eyebrow">Privacy notice</span>
        <h1>Your information.</h1>
        <p>
          This notice describes how the Quantara Labs website is designed to
          handle enquiries and preferences. It should be reviewed by the
          business before publication.
        </p>
        <h2>Information you choose to share</h2>
        <p>
          When you contact us, we request your name, business name, email
          address and a description of your enquiry. Please do not submit
          confidential business information or sensitive personal data through
          the public form.
        </p>
        <h2>How enquiries are handled</h2>
        <p>
          The enquiry form is designed to deliver your message through EmailJS
          to our team. Information is used to review and respond to your request
          and arrange a discovery call. Contacting us by WhatsApp or email is
          subject to the relevant provider’s privacy practices.
        </p>
        <h2>Cookies and browser preferences</h2>
        <p>
          The website stores your privacy preferences locally. Optional
          analytics and marketing tracking are not currently implemented by this
          website. You may adjust preferences from the footer.
        </p>
        <h2>Contact us</h2>
        <p>
          For privacy enquiries or requests relating to your information,
          contact{" "}
          <a className="text-link" href={"mailto:" + site.email}>
            {site.email}
          </a>
          .
        </p>
      </div>
    </Section>
  );
}
