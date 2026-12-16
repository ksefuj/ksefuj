import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { withSiteSuffix } from "@/lib/page-title";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SectionContainer } from "@/components/section-container";
import { ContentRow } from "@/components/content-row";
import {
  BlogListing,
  BlogListingFallback,
  type BlogListingItem,
  type BlogListingProps,
} from "@/components/blog-listing";
import { OfficeInvite } from "@/components/office-invite";
import { Pagination } from "@/components/pagination";
import { LanguagePicker } from "../language-picker";
import {
  type BlogIndexEntry,
  blogPageCount,
  blogPagePath,
  blogPageSlice,
  getBlogIndexEntries,
} from "@/lib/blog-index";
import { CONTENT_TOPICS, isContentTopic, topicLabels } from "@/lib/topics";

/** Page counts per locale, for `generateStaticParams` of `/blog/page/[n]`. */
export async function getBlogPageCount(locale: string): Promise<number> {
  return blogPageCount((await getBlogIndexEntries(locale)).length);
}

// No `searchParams` anywhere on the blog index: reading them would make the routes dynamic. Pages
// are static (15 posts and guides each); `?topic=` / `?filter=translated` are applied client-side
// over the whole index, loaded on demand from `/api/listing/[locale]`.

export async function generateBlogIndexMetadata(locale: string, page: number): Promise<Metadata> {
  const tContent = await getTranslations({ locale, namespace: "content.blog" });

  const canonical = blogPagePath(locale, page);
  const pageSuffix = page > 1 ? ` (${tContent("pagination.page", { page })})` : "";
  const title = withSiteSuffix(`${tContent("metaTitle")}${pageSuffix}`);
  const description = tContent("metaDescription");

  return {
    title,
    description,
    // Filtered URLs (`?topic=`, `?filter=`) share this static HTML; the canonical below points
    // them at the bare listing. Language alternates only exist for page one: page counts differ
    // per locale, so page N has no counterpart elsewhere.
    alternates: {
      canonical,
      ...(page === 1 && {
        languages: {
          "x-default": "/blog",
          pl: "/blog",
          en: "/en/blog",
          uk: "/uk/blog",
        },
      }),
      types: {
        "application/rss+xml": "/feed.xml",
      },
    },
    openGraph: {
      title,
      description,
      url: `https://ksefuj.to${canonical}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export async function BlogIndexPage({ locale, page }: { locale: string; page: number }) {
  const [entries, t] = await Promise.all([
    getBlogIndexEntries(locale),
    getTranslations({ locale, namespace: "content" }),
  ]);

  const pageCount = blogPageCount(entries.length);
  const basePath = blogPagePath(locale, 1);

  const toItem = ({ entry, section }: BlogIndexEntry, withLead: boolean): BlogListingItem => {
    const topic = isContentTopic(entry.frontmatter.topic) ? entry.frontmatter.topic : undefined;
    const common = {
      key: `${section}:${entry.plSlug}`,
      topic,
      translated: entry.contentLocale === locale,
    };
    // Only the very first row of the index is a lead; every other row is a plain card.
    if (withLead) {
      return {
        ...common,
        lead: (
          <ContentRow
            item={entry}
            locale={locale}
            section={section}
            variant="lead"
            headingLevel="h2"
            showUpdated
            track={{
              event: "featured_post_clicked",
              props: { locale, slug: entry.frontmatter.slug, section },
            }}
          />
        ),
      };
    }
    return {
      ...common,
      card: (
        <ContentRow item={entry} locale={locale} section={section} headingLevel="h2" showUpdated />
      ),
    };
  };

  const topicsFor = (list: readonly BlogIndexEntry[]) =>
    CONTENT_TOPICS.filter((topic) => list.some(({ entry }) => entry.frontmatter.topic === topic));

  const pageEntries = blogPageSlice(entries, page);

  const listing: BlogListingProps = {
    locale,
    basePath,
    items: pageEntries.map((entry, index) => toItem(entry, page === 1 && index === 0)),
    topics: {
      all: topicsFor(entries),
      translated: topicsFor(entries.filter(({ entry }) => entry.contentLocale === locale)),
    },
    rowsUrl: `/api/listing/${locale}`,
    pagination:
      pageCount > 1 ? (
        <Pagination
          label={t("blog.pagination.label")}
          previous={
            page > 1
              ? { href: blogPagePath(locale, page - 1), label: t("blog.pagination.newer") }
              : null
          }
          next={
            page < pageCount
              ? { href: blogPagePath(locale, page + 1), label: t("blog.pagination.older") }
              : null
          }
          status={t("blog.pagination.status", { page, total: pageCount })}
        />
      ) : undefined,
    labels: {
      allTopics: t("discovery.allTopics"),
      topics: topicLabels(t),
      topicFilter: t("discovery.topicFilterLabel"),
      languageFilter: t("discovery.languageFilterLabel"),
      languageAll: t("blog.filter.all"),
      languageTranslatedOnly: t("blog.filter.translatedOnly"),
      empty: t("blog.empty"),
    },
  };

  return (
    <>
      <SiteHeader locale={locale} languagePicker={<LanguagePicker currentLocale={locale} />} />
      <main className="min-h-screen">
        <SectionContainer>
          <div className="space-y-10">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 font-display">
                  {t("blog.title")}
                </h1>
                <a
                  href="/feed.xml"
                  title="RSS"
                  aria-label="RSS"
                  className="shrink-0 text-slate-400 hover:text-violet-500 transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M6.18 15.64a2.18 2.18 0 0 1 2.18 2.18C8.36 19.01 7.38 20 6.18 20C4.98 20 4 19.01 4 17.82a2.18 2.18 0 0 1 2.18-2.18M4 4.44A15.56 15.56 0 0 1 19.56 20h-2.83A12.73 12.73 0 0 0 4 7.27V4.44m0 5.66a9.9 9.9 0 0 1 9.9 9.9h-2.83A7.07 7.07 0 0 0 4 12.93V10.1z" />
                  </svg>
                </a>
              </div>
              <p className="text-lg text-slate-600">{t("blog.description")}</p>
            </div>

            <Suspense fallback={<BlogListingFallback {...listing} />}>
              <BlogListing {...listing} />
            </Suspense>

            <OfficeInvite locale={locale} placement="blog" className="text-sm text-slate-500" />
          </div>
        </SectionContainer>
      </main>
      <SiteFooter />
    </>
  );
}
