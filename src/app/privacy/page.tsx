import { ogImages, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import { Section } from "@/components/editorial/Shared";
export const metadata = pageMetadata(
  "Privacy notice",
  "Information about website enquiries and local privacy preferences.",
  "/privacy",
  ogImages.home,
);
export default function Privacy() {
  return (
    <Section>
      <div className="prose">
        <span className="eyebrow">Privacy notice · Draft for review</span>
        <h1>Your information.</h1>
        <p>
          This draft describes how the Quantara Labs website currently handles
          enquiries and preferences. It is prepared for business and legal
          review and is not a statement of legal approval.
        </p>
        <h2>Who we are</h2>
        <p>
          Quantara Labs is a Sri Lanka-based business systems and automation
          consultancy. The public contact details on this website are{" "}
          <a className="text-link" href={"mailto:" + site.email}>
            {site.email}
          </a>{" "}
          and WhatsApp at{" "}
          <a
            className="text-link"
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            +94 74 219 8574
          </a>
          . Company registration details are not published on this website and
          should be confirmed by the owners before this notice is approved.
        </p>
        <h2>Information you choose to share</h2>
        <p>
          The discovery-call form asks for your name, business name, email
          address, an optional area of interest and a description of the
          problem. The Quantara Social form asks for name, business name,
          industry, optional website, budget, marketing channels, objective,
          message and either an email address or WhatsApp number. Please do not
          submit confidential business information or sensitive personal data
          through these public forms.
        </p>
        <h2>Why we collect it</h2>
        <p>
          Enquiry details are used to review your request, reply to you and
          arrange a discovery call or marketing conversation. We do not use the
          public forms to create a customer account on this website.
        </p>
        <h2>How enquiries are delivered</h2>
        <p>
          When EmailJS is configured, the website sends form contents through
          EmailJS to the Quantara team. EmailJS is a third-party delivery
          service and processes the submitted fields in order to deliver the
          message. If EmailJS is not configured, the form does not send and
          asks you to use email or WhatsApp instead. Contacting us directly by
          email or WhatsApp is also subject to those providers’ practices.
        </p>
        <h2>Hosting</h2>
        <p>
          This website is built as a static export. The production hosting
          provider should be confirmed by the owners and named here before
          publication. This draft does not invent a hosting arrangement that is
          not documented in the project.
        </p>
        <h2>Cookies and browser storage</h2>
        <p>
          The website stores your privacy preferences in local storage and a
          lightweight consent cookie so the notice does not need to be shown on
          every visit. Optional analytics, functional and marketing tracking
          are not currently implemented. Closing the cookie notice saves
          essential-only preferences. Optional tracking stays off unless a
          recorded preference later enables it, and no tracking scripts are
          loaded by the current website.
        </p>
        <h2>Retention and legal requests</h2>
        <p>
          Retention periods, data-subject procedures and any regulatory claims
          must be confirmed by the business and its advisers. This draft does
          not invent those details.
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
