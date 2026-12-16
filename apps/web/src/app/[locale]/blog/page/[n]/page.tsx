import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { BlogIndexPage, generateBlogIndexMetadata, getBlogPageCount } from "../../blog-index";

// Pages 2..N only, per locale. Page 1 is `/blog`; `/blog/page/1` and out-of-range numbers 404.
export const dynamicParams = false;

interface Props {
  params: Promise<{ locale: string; n: string }>;
}

export async function generateStaticParams() {
  const perLocale = await Promise.all(
    routing.locales.map(async (locale) => {
      const count = await getBlogPageCount(locale);
      return Array.from({ length: Math.max(0, count - 1) }, (_, index) => ({
        locale,
        n: String(index + 2),
      }));
    }),
  );
  return perLocale.flat();
}

function parsePage(n: string): number {
  return /^[1-9]\d*$/.test(n) ? Number(n) : 0;
}

// The canonical URL and hreflang alternates come from `generateBlogIndexMetadata`.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, n } = await params;
  const page = parsePage(n);
  if (page < 2) {
    notFound();
  }
  return generateBlogIndexMetadata(locale, page);
}

export default async function BlogPageN({ params }: Props) {
  const { locale, n } = await params;
  const page = parsePage(n);
  if (page < 2 || page > (await getBlogPageCount(locale))) {
    notFound();
  }
  return <BlogIndexPage locale={locale} page={page} />;
}
