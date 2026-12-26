import { industries } from "@/content/site";
import { IndustryDetail } from "@/components/editorial/DetailPages";
import { ogImages, pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Growing SMEs automation and software",
  industries[2].description,
  "/industries/sme",
  ogImages.sme,
);
export default function Page() {
  return <IndustryDetail industry={industries[2]} />;
}
