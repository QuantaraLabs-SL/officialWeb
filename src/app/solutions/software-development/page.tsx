import { services } from "@/content/site";
import { ServiceDetail } from "@/components/editorial/DetailPages";
import { ogImages, pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Custom software development",
  "Purpose-built business software, web and mobile applications in Sri Lanka and internationally.",
  "/solutions/software-development",
  ogImages.work,
);
export default function Page() {
  return <ServiceDetail service={services[2]} />;
}
