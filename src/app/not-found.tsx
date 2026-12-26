import { CTA, Section } from "@/components/editorial/Shared";
import { ogImages, pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata(
    "Page not found",
    "The requested Quantara Labs page is not available.",
    "/404",
    ogImages.home,
  ),
  title: {
    absolute: "Page not found | Quantara Labs",
  },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Section>
      <div
        style={{ minHeight: "40vh", display: "grid", alignContent: "center" }}
      >
        <h1>Page not found.</h1>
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
