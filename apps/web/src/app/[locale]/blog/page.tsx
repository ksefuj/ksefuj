import type { Metadata } from "next";
import { BlogIndexPage, generateBlogIndexMetadata } from "./blog-index";

interface Props {
  params: Promise<{ locale: string }>;
}

// The canonical URL and hreflang alternates come from `generateBlogIndexMetadata`.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return generateBlogIndexMetadata(locale, 1);
}

export default async function BlogListPage({ params }: Props) {
  const { locale } = await params;
  return <BlogIndexPage locale={locale} page={1} />;
}
