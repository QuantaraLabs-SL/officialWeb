import { InsightsIndex } from "@/components/editorial/Insights";
import { ogImages, pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata(
    "Business and technology insights",
    "Practical guides about business operations, automation, software and technology strategy.",
    "/insights",
    ogImages.insights,
  ),
  robots: { index: false, follow: true },
};

export default InsightsIndex;
