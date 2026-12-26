# Quantara Labs — Editorial Engineering redesign

Implemented from the refined Stitch desktop/mobile visual references as a single responsive Next.js application on a dedicated local branch, then refined for production readiness.

## Status
- **Code readiness:** the editorial site, content corrections, navigation, SEO, cookie handling, unused-code cleanup and static export are in place on `redesign/editorial-engineering`.
- **Launch readiness:** not ready to publish. EmailJS is not configured in this environment, no real enquiry has been sent, and privacy/terms remain drafts pending owner and legal review.
- No commit, push, merge or deployment was made.

## Completed improvements
- Repositioned Mento as a live education-support platform for Sri Lankan students studying in Australia. Administration is described as a supporting capability. Tutoring copy states that students remain the authors of assessed work.
- Replaced Mento with SCMS on the Growing SMEs page and labelled SCMS as an independent software project, not a verified commercial client deployment.
- Distinguished B’LUX as a demonstration, Digital Wedding Invitations as a live Quantara project, and Mento as a Quantara venture.
- Replaced generic industry problem copy and index-cycled service links with explicit problem and solution records mapped to real service slugs.
- Tightened homepage copy, reduced repeated eyebrows, linked the featured SCMS screenshot to `/work/scms`, and added Digital Wedding Invitations in an asymmetric work layout.
- Added a desktop Company disclosure for About Quantara Labs, Our Approach and Business Diagnostic, with Escape-to-close, `aria-expanded` and matching mobile links.
- Kept EmailJS, added shared configuration checks, field-level Social validation, retained values, sending locks, and email/WhatsApp alternatives. Social delivery no longer falls back to the contact template.
- Rewrote privacy and terms as accurate drafts. Draft status remains.
- Cookie close now saves essential-only preferences and does not enable optional tracking.
- Added page-specific Open Graph images, a 404 title, and `noindex` on `/blogs` aliases while keeping `/insights` canonicals.
- Removed confirmed unused pre-redesign components, blog UI, leftover images and unused GSAP, Three.js, Framer Motion and Radix dependencies.

## Architecture
- Next.js App Router with `output: "export"` and `images.unoptimized: true`.
- Shared content lives in `src/content/site.ts` and `src/content/articles.ts`.
- Editorial UI lives in `src/components/editorial/` plus Header, Footer and CookieConsent.
- `/blogs` and `/blogs/[slug]` remain accessible aliases. Canonical URLs point to `/insights`.
- Consent is stored locally. `src/lib/server/consent-route.ts` is retained for a future server deployment and is not served by the static export.

## Files modified
- Content and SEO: `src/content/site.ts`, `src/lib/seo.ts`, `src/lib/emailjs.ts`, `src/app/layout.tsx`, `src/app/not-found.tsx`, `src/app/sitemap.ts` unchanged, page metadata across public routes.
- Pages: homepage, work, industries, solutions, contact, social, privacy, terms, blogs aliases.
- Components: `Header.tsx`, `Shared.tsx`, `DetailPages.tsx`, `CookieConsent.tsx`, `ContactForm.tsx`, `GrowthForm.tsx`.
- Styles: `src/app/globals.css`.
- Config: `.env.example`, `package.json`, `package-lock.json`.
- Preserved earlier uncommitted work: navigation scroll fix, page-enter motion, real work screenshots, Mento and wedding live links.

## Environment requirements
Copy the names in `.env.example` into `.env.local` for development, or set them in the hosting environment:

- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
- `NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID` (optional)
- `NEXT_PUBLIC_EMAILJS_SOCIAL_TEMPLATE_ID`

Do not commit real values. This workspace currently has no `.env.local`, and the EmailJS variables are unset. Contact and Social forms therefore show the unconfigured-delivery message and keep entered values.

## Verification
- `npm run lint`: 0 errors; 7 warnings remain in unused Figma helper scripts.
- `npx tsc --noEmit`: passed.
- `npm run build`: successful static export, 45 generated route entries.
- Production-compatible static server on `out/`: unknown routes return HTTP 404 and `404.html` with title `Page not found | Quantara Labs`.
- 162 route/viewport checks at 1440, 1280, 1024, 768, 390 and 360 found no horizontal overflow and one H1 per page.
- Image loading rechecked after scroll on `/`, `/work`, `/work/mento`, `/industries/sme`, `/about` and `/contact` at 1440 and 390: no broken images.
- `/blogs` canonical is `https://www.quantaralabs.live/insights` with `noindex, follow`.
- Browser checks: Company dropdown and Escape, mobile menu, SCMS screenshot navigation, Mento case study, SME/SCMS pairing, FAQ, workflow diagram, cookie close saving essential-only preferences, contact field errors, contact unconfigured submit with retained values, Social field errors.
- Social valid submit was not executed in the browser after the empty-form check. EmailJS is unconfigured, so delivery remains unverified.
- No real enquiry was sent.

## Lighthouse
Measured locally against the static export. These are lab scores, not field data.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 76 | 100 | 100 | 100 | 7.3 s | 0 | 0 ms |
| `/contact` | 79 | 100 | 100 | 100 | 5.9 s | 0 | 30 ms |
| `/work/mento` | 80 | 100 | 100 | 100 | 5.6 s | 0 | not remeasured after rebuild |

Lighthouse started with empty storage, so the LCP element was the cookie notice. Local TTFB was also elevated on the static file server. Re-measure on the production host after EmailJS and hosting are confirmed.

## Original audit findings

| Finding | Status |
| --- | --- |
| Contact and Social forms cannot send | Pending owner configuration |
| Privacy and terms are still drafts | Pending owner/legal approval |
| Mento case study does not match the live product | Fixed |
| Growing SMEs is paired with Mento | Fixed |
| Industry pages reuse generic problem copy | Fixed |
| Industry solution links cycle services by index | Fixed |
| Homepage SCMS screenshot is not a link | Fixed |
| Wedding project is missing from the homepage | Fixed |
| 404 page keeps the homepage title | Fixed |
| Cookie banner can be closed without a choice | Fixed |
| Inner pages share one Open Graph image | Fixed |
| Homepage is long and label-heavy | Fixed |
| Desktop nav hides Approach and Diagnostic | Fixed |
| Pre-redesign code and assets remain in the repo | Fixed |
| Terms still describe illustrative examples | Fixed |

## Outstanding production blockers
- Configure EmailJS service, public key and templates, including the Social template. Then send a real contact enquiry and a real Social enquiry after the owners approve the test recipient and message.
- Owners and legal reviewers must approve the draft privacy and terms, including any company registration, retention and hosting details that are still unpublished.
- Confirm production hosting, canonical domain and that the host serves `404.html` with a 404 status.
- Optional tracking remains unimplemented and disabled.

## Deployment
1. `npm ci`
2. Set the EmailJS public variables in the host.
3. `npm run build`
4. Serve `out/` as a static site. Do not use `next start`.
5. Confirm `/`, `/contact`, `/social`, `/blogs`, a missing URL, and one real enquiry after owner approval.

No automatic push or deployment.
