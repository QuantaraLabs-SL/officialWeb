import { ogImages, pageMetadata } from "@/lib/seo";
import { InsightsIndex } from "@/components/editorial/Insights";
export const metadata = pageMetadata(
  "Business and technology insights",
  "Practical guides about business operations, automation, software and technology strategy.",
  "/insights",
  ogImages.insights,
);
export default InsightsIndex;
