# Quantara Labs — Editorial Engineering redesign

Implemented from the refined Stitch desktop/mobile visual references as a single responsive Next.js application on a dedicated local branch.

## Deployment
- Existing Next.js static export is preserved. Use npm ci, npm run build. Output is out/.
- Configure the existing EmailJS public variables from .env.example in your hosting environment. No secret credentials are required in source.
- The contact flow sends the existing template fields, shows success only after EmailJS returns successfully, keeps inputs on failure, and offers verified existing site contact channels.
- The old POST consent handler is retained at src/lib/server/consent-route.ts for a future server deployment. Static export cannot serve POST endpoints; consent is stored locally and no telemetry is sent.
- Existing /blogs and article slugs remain as accessible aliases with /insights canonicals, rather than broken redirects on static hosting.
- Actual project screenshots have not been supplied. The UI previews are explicitly labelled illustrations; replace them with approved screenshots when available.
- Confirm names/roles, contact details, project scope, existing URL preference, and review the draft privacy and terms before publication. Configure EmailJS template matching, authorized domains and any anti-abuse controls; test real delivery before deploying. Optional tracking remains disabled until approved and configured.
- The Quantara Social marketing enquiry form uses the shared editorial design and existing social EmailJS template. Its WhatsApp option prepares a message and leaves sending to the visitor.
- No automatic push/deployment.

## Local verification
- npm run build: successful static export (42 HTML files, 45 generated route entries).
- npm run lint: no errors; remaining warnings are in pre-existing legacy components and Figma tooling.
- Checked exported internal links and local image paths, plus single page titles and H1 tags.
- Rendered desktop (1440px) and mobile (390px) in Chromium. Verified mobile navigation, responsive widths across 11 representative routes, workflow selection, cookie preferences, contact field validation and query prefill, missing EmailJS configuration handling, and preparation of the social WhatsApp message. No real enquiry was sent.
- Preview locally with npm run dev; production hosting should serve out/ as a static site after npm run build.
