import { notFound } from "next/navigation";
import { BLOG_ARTICLES } from "@/data/securenode";
import { BlogDetailExperience } from "@/components/BlogDetailExperience";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((a) => ({ id: a.id }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = BLOG_ARTICLES.find((a) => a.id === id);
  if (!article) notFound();

  return <BlogDetailExperience article={article} />;
}
