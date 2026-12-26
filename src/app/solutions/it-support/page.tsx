import { services } from "@/content/site";
import { ServiceDetail } from "@/components/editorial/DetailPages";
import { ogImages, pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Technology support",
  "Software maintenance, monitoring and ongoing technical improvements.",
  "/solutions/it-support",
  ogImages.sme,
);
export default function Page() {
  return <ServiceDetail service={services[3]} />;
}
