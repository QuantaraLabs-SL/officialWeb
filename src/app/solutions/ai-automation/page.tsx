import { services } from "@/content/site";
import { ServiceDetail } from "@/components/editorial/DetailPages";
import { ogImages, pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Workflow automation and AI",
  "Connect business systems and automate repetitive tasks with human oversight.",
  "/solutions/ai-automation",
  ogImages.work,
);
export default function Page() {
  return <ServiceDetail service={services[1]} />;
}
