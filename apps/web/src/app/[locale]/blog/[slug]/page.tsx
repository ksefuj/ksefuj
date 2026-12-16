import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import { withSiteSuffix } from "@/lib/page-title";
import { getTranslations } from "next-intl/server";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LanguagePicker } from "../../language-picker";
import { BlogPostLayout } from "@/components/layouts/blog-post-layout";
import { DraftNotice } from "@/components/draft-notice";
import { TranslationBanner } from "@/components/translation-banner";
import {
  buildContentLocalePaths,
  buildContentPath,
  buildHreflangAlternates,
  buildLocalizedCanonical,
  extractHeadings,
  getContentItemWithFallback,
  listSlugs,
  resolveContentRedirect,
} from "@/lib/content";
import { buildAuthorPath, getAuthor, getOffice, localize } from "@/lib/authors";
import { compileMDXContent } from "@/lib/compile-mdx";
import { buildArticleSchema, buildBreadcrumbSchema } from "@/lib/structured-data";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const slugs = await listSlugs(locale, "blog");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const result = await getContentItemWithFallback(locale, "blog", slug);
  if (!result) {
    return {};
  }

  const { item } = result;

  const canonical = buildLocalizedCanonical(locale, "blog", slug, item.frontmatter);
  const hreflang = buildHreflangAlternates("blog", item.frontmatter.translations);
  const ogLocaleMap: Record<string, string> = { en: "en_US", uk: "uk_UA" };
  const ogLocale = ogLocaleMap[locale] ?? "pl_PL";

  return {
    title: withSiteSuffix(item.frontmatter.title),
    description: item.frontmatter.description,
    ...(item.frontmatter.draft ? { robots: { index: false, follow: false } } : {}),
    alternates: {
      canonical,
      ...(Object.keys(hreflang).length > 0 ? { languages: hreflang } : {}),
    },
    openGraph: {
      title: item.frontmatter.title,
      description: item.frontmatter.description,
      type: "article",
      url: `https://ksefuj.to${buildContentPath(locale, "blog", slug)}`,
      locale: ogLocale,
      publishedTime: item.frontmatter.date,
      modifiedTime: item.frontmatter.updated,
      ...(item.frontmatter.seo?.ogImage ? { images: [{ url: item.frontmatter.seo.ogImage }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: item.frontmatter.title,
      description: item.frontmatter.description,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  const result = await getContentItemWithFallback(locale, "blog", slug);
  if (!result) {
    notFound();
  }

  const { item, contentLocale } = result;

  const redirectPath = resolveContentRedirect(
    locale,
    "blog",
    slug,
    contentLocale,
    item.frontmatter,
  );
  if (redirectPath) {
    permanentRedirect(redirectPath);
  }

  const headings = extractHeadings(item.content);
  const urlPath = buildContentPath(locale, "blog", slug);
  const author = item.frontmatter.author ? await getAuthor(item.frontmatter.author) : null;
  const office = author?.office ? await getOffice(author.office) : null;
  const schema = buildArticleSchema(
    item.frontmatter,
    urlPath,
    locale,
    author
      ? {
          name: author.name,
          path: buildAuthorPath(locale, author.slug),
          jobTitle: localize(author.role, locale),
          office: office ? { name: office.name, url: office.website } : undefined,
        }
      : null,
  );
  const tListing = await getTranslations({ locale, namespace: "content.blog" });
  const tProfiles = await getTranslations({ locale, namespace: "profiles" });
  const breadcrumbs = buildBreadcrumbSchema([
    { name: "ksefuj.to", path: locale === "pl" ? "/" : `/${locale}` },
    { name: tListing("title"), path: locale === "pl" ? "/blog" : `/${locale}/blog` },
    { name: item.frontmatter.title, path: urlPath },
  ]);
  const localePaths = buildContentLocalePaths("blog", slug, item.frontmatter.translations);

  const { content } = await compileMDXContent({ source: item.content, locale: contentLocale });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }}
      />
      <SiteHeader
        locale={locale}
        languagePicker={<LanguagePicker currentLocale={locale} localePaths={localePaths} />}
      />
      <main className="min-h-screen">
        {item.frontmatter.draft && <DraftNotice>{tProfiles("draftNotice")}</DraftNotice>}
        {contentLocale !== locale && (
          <div className="max-w-4xl mx-auto px-4 md:px-6 pt-8">
            <TranslationBanner
              uiLocale={locale}
              contentLocale={contentLocale}
              section="blog"
              slug={slug}
            />
          </div>
        )}
        <BlogPostLayout
          frontmatter={item.frontmatter}
          readingTime={item.readingTime}
          headings={headings}
          locale={locale}
          contentLocale={contentLocale !== locale ? contentLocale : undefined}
        >
          {content}
        </BlogPostLayout>
      </main>
      <SiteFooter />
    </>
  );
}
