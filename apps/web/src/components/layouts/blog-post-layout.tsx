import React from "react";
import { getTranslations } from "next-intl/server";
import { TableOfContents } from "@/components/table-of-contents";
import { ContributeFooter } from "@/components/contribute-footer";
import { TrackedAnchor } from "@/components/tracked-anchor";
import { ShareButton } from "@/components/share-button";
import { ArticleFeedback } from "@/components/article-feedback";
import { OfficeInvite } from "@/components/office-invite";
import { ReadNext } from "@/components/read-next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { TopicLabel } from "@/components/topic-label";
import { ArticleStatus } from "@/components/article-status";
import { AuthorByline } from "@/components/author-byline";
import { AuthorCard } from "@/components/author-card";
import { MoreFromColumn } from "@/components/more-from-column";
import { MoreInTopic } from "@/components/more-in-topic";
import { SidebarNewsletter } from "@/components/sidebar-newsletter";
import { ArticleNewsletter } from "@/components/article-newsletter";
import { getAuthor, getOffice } from "@/lib/authors";
import { getColumnForAuthor, pickMoreFromColumn } from "@/lib/columns";
import type { Frontmatter } from "@/lib/content";
import { getUpdatedDay, toIsoDay } from "@/lib/content-dates";
import Link from "next/link";
import { buildListingHref } from "@/lib/listing-filters";
import { isContentTopic } from "@/lib/topics";

interface BlogPostLayoutProps {
  frontmatter: Frontmatter;
  readingTime: number;
  headings: Array<{ level: 2 | 3; text: string; id: string }>;
  children: React.ReactNode;
  locale: string;
  contentLocale?: string;
}

export async function BlogPostLayout({
  frontmatter,
  readingTime,
  headings,
  children,
  locale,
  contentLocale,
}: BlogPostLayoutProps) {
  const [t, tNav, tProfiles] = await Promise.all([
    getTranslations({ locale, namespace: "content" }),
    getTranslations({ locale, namespace: "nav" }),
    getTranslations({ locale, namespace: "profiles" }),
  ]);
  const author = frontmatter.author ? await getAuthor(frontmatter.author) : null;
  const office = author?.office ? await getOffice(author.office) : null;
  const column = author ? await getColumnForAuthor(locale, author) : null;
  const moreFromColumn = column
    ? pickMoreFromColumn(column.posts, {
        plSlug: frontmatter.translations?.pl ?? frontmatter.slug,
        draft: frontmatter.draft === true,
      })
    : [];
  const p = locale === "pl" ? "" : `/${locale}`;
  const listHref = `${p}/blog`;
  const dateFormatted = new Date(frontmatter.date).toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const updatedDay = getUpdatedDay(frontmatter);
  const updatedFormatted = updatedDay
    ? new Date(updatedDay).toLocaleDateString(locale, {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-12">
      <Breadcrumbs
        label={t("layout.breadcrumb")}
        items={[
          { label: t("layout.home"), href: p || "/" },
          { label: tNav("blog"), href: listHref },
          { label: frontmatter.title },
        ]}
      />

      <div className="lg:grid lg:grid-cols-[1fr_220px] lg:gap-12">
        <article>
          <header className="mb-8 space-y-4">
            {isContentTopic(frontmatter.topic) && (
              <p className="text-sm font-medium">
                <Link
                  href={buildListingHref(listHref, { topic: frontmatter.topic })}
                  className="group"
                >
                  <TopicLabel topic={frontmatter.topic}>
                    {t(`topics.${frontmatter.topic}`)}
                  </TopicLabel>
                </Link>
              </p>
            )}

            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight font-display">
              {frontmatter.title}
            </h1>

            {author && <AuthorByline author={author} office={office} locale={locale} />}
            {column && (
              <p className="text-sm text-slate-500">
                <Link
                  href={column.path}
                  prefetch={false}
                  className="font-medium text-violet-600 underline-offset-2 hover:text-violet-700 hover:underline"
                >
                  {tProfiles("fromColumn", { name: column.name })}
                </Link>
              </p>
            )}

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500">
              <time dateTime={toIsoDay(frontmatter.date)}>{dateFormatted}</time>
              {updatedDay && (
                <>
                  <span aria-hidden>·</span>
                  <time dateTime={updatedDay}>
                    {t("layout.updated", { date: updatedFormatted })}
                  </time>
                </>
              )}
              <span aria-hidden>·</span>
              <span>{t("layout.readingTime", { minutes: readingTime })}</span>
              <span aria-hidden>·</span>
              <a
                href="#ai-open-source"
                className="underline-offset-2 hover:text-violet-600 hover:underline transition-colors"
              >
                {author ? tProfiles("aiNoteAuthored") : t("layout.aiNote")}
              </a>
              <span aria-hidden>·</span>
              <ShareButton title={frontmatter.title} locale={locale} />
            </div>
            <ArticleStatus status={frontmatter.status} locale={locale} />
            {frontmatter.basedOn && (
              <p className="text-sm text-slate-500">
                {tProfiles.rich("basedOn", {
                  title: frontmatter.basedOn.title,
                  link: (chunks) => (
                    <TrackedAnchor
                      href={frontmatter.basedOn?.url}
                      external
                      follow
                      className="underline underline-offset-2 hover:text-violet-600"
                    >
                      {chunks}
                    </TrackedAnchor>
                  ),
                })}
              </p>
            )}
          </header>

          <div className="prose prose-slate max-w-none mdx-content">{children}</div>

          <ArticleFeedback
            section="blog"
            locale={contentLocale ?? locale}
            slug={frontmatter.slug}
          />

          {frontmatter.sources && frontmatter.sources.filter((s) => s.url).length > 0 && (
            <div className="mt-10 pt-6 border-t border-slate-200">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">
                {t("layout.sources")}
              </h2>
              <ul className="space-y-1.5">
                {frontmatter.sources
                  .filter((s) => s.url)
                  .map((source) => (
                    <li key={source.url} className="text-sm">
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-500 hover:text-violet-600 transition-colors"
                      >
                        {source.label}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          )}

          {author && (
            <>
              <AuthorCard author={author} office={office} locale={locale} />
              {column && (
                <MoreFromColumn
                  locale={locale}
                  name={column.name}
                  path={column.path}
                  items={moreFromColumn}
                />
              )}
              <OfficeInvite locale={locale} placement="author_card" />
            </>
          )}

          <ArticleNewsletter locale={locale} topic={frontmatter.topic} />

          <ReadNext locale={locale} section="blog" frontmatter={frontmatter} />

          <MoreInTopic locale={locale} section="blog" frontmatter={frontmatter} />

          <ContributeFooter
            locale={locale}
            section={frontmatter.section}
            slug={frontmatter.slug}
            contentLocale={contentLocale}
            authored={
              author
                ? {
                    heading: tProfiles("authoredFooterHeading", { name: author.name }),
                    body: tProfiles("authoredFooterBody"),
                  }
                : undefined
            }
          />
        </article>

        {/* Sidebar TOC (desktop only) */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto">
            <TableOfContents headings={headings} />
            <SidebarNewsletter locale={locale} />
          </div>
        </aside>
      </div>
    </div>
  );
}
