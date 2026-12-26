import { notFound } from "next/navigation";
import { articles } from "@/content/articles";
import { ogImages, pageMetadata } from "@/lib/seo";
import { Article } from "@/components/editorial/Insights";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const a = articles.find((a) => a.slug === slug);
  return a
    ? pageMetadata(a.title, a.summary, "/insights/" + slug, ogImages.insights)
    : {};
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const a = articles.find((a) => a.slug === slug);
  if (!a) notFound();
  return <Article article={a} />;
}
