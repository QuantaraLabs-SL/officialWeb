import { industries } from "@/content/site";
import { IndustryDetail } from "@/components/editorial/DetailPages";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Retail and distribution automation and software",
  industries[0].description,
  "/industries/retail-distribution",
);
export default function Page() {
  return <IndustryDetail industry={industries[0]} />;
}
