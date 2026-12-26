import { services } from "@/content/site";
import { ServiceDetail } from "@/components/editorial/DetailPages";
import { ogImages, pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Business process optimization",
  "Simplify operational workflows and identify bottlenecks before investing in software.",
  "/solutions/business-optimization",
  ogImages.sme,
);
export default function Page() {
  return <ServiceDetail service={services[0]} />;
}
