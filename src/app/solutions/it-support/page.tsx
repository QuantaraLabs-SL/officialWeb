import { services } from "@/content/site";
import { ServiceDetail } from "@/components/editorial/DetailPages";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Technology support",
  "Software maintenance, monitoring and ongoing technical improvements.",
  "/solutions/it-support",
);
export default function Page() {
  return <ServiceDetail service={services[3]} />;
}
