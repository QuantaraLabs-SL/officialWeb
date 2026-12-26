import { site } from "@/content/site";
import { ogImages, pageMetadata } from "@/lib/seo";
import ContactForm from "./ContactForm";
export const metadata = pageMetadata(
  "Contact and free discovery call",
  "Tell Quantara Labs about your business workflow or software requirements. Request a free discovery call.",
  "/contact",
  ogImages.contact,
);
export default function Contact() {
  return (
    <section className="section section-paper">
      <div className="container contact-layout">
        <div>
          <span className="eyebrow">Discovery call & contact</span>
          <h1>Let’s understand your business.</h1>
          <p className="lead">
            Our first conversation is about understanding the operational
            problem you are facing, not immediately selling software.
          </p>
          <div className="contact-links">
            <div>
              <span className="mono">WhatsApp</span>
              <p>Prefer a quick message?</p>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                Message us on WhatsApp ↗
              </a>
            </div>
            <div>
              <span className="mono">Email</span>
              <p>Share a general project enquiry.</p>
              <a href={"mailto:" + site.email}>{site.email}</a>
            </div>
            <div>
              <span className="mono">What happens next</span>
              <p>
                We review your enquiry, arrange an introductory call and discuss
                the appropriate next step.
              </p>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
