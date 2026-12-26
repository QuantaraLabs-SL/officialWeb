import { articles } from "@/content/articles";
import { ogImages, pageMetadata } from "@/lib/seo";
import InsightsSlugPage, {
  generateStaticParams,
} from "../../insights/[slug]/page";

type Props = { params: Promise<{ slug: string }> };

export { generateStaticParams };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return {};
  return {
    ...pageMetadata(
      article.title,
      article.summary,
      "/insights/" + slug,
      ogImages.insights,
    ),
    robots: { index: false, follow: true },
  };
}

export default InsightsSlugPage;
