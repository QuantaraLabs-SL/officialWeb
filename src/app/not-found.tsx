import { CTA, Section } from "@/components/editorial/Shared";
export default function NotFound() {
  return (
    <Section>
      <div
        style={{ minHeight: "40vh", display: "grid", alignContent: "center" }}
      >
        <span className="eyebrow">Page not found · 404</span>
        <h1>Let’s get you back on track.</h1>
        <p className="lead">
          The page you requested has moved or isn’t available.
        </p>
        <div className="actions">
          <CTA href="/">Back to homepage</CTA>
          <CTA href="/contact" variant="secondary">
            Contact us
          </CTA>
        </div>
      </div>
    </Section>
  );
}
