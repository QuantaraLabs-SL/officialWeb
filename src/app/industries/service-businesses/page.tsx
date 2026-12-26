import { industries } from "@/content/site";
import { IndustryDetail } from "@/components/editorial/DetailPages";
import { ogImages, pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Service businesses automation and software",
  industries[1].description,
  "/industries/service-businesses",
  ogImages.services,
);
export default function Page() {
  return <IndustryDetail industry={industries[1]} />;
}
