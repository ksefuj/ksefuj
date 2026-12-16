import type { ReactNode } from "react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { AuthorAvatar } from "@/components/author-avatar";
import { ContentRow } from "@/components/content-row";
import { DraftNotice } from "@/components/draft-notice";
import { ProfileIcon } from "@/components/profile-icons";
import {
  ProfileCheckList,
  ProfileHeader,
  profileHeadingClasses,
} from "@/components/profile-layout";
import { ProfileArticles } from "@/components/profile-articles";
import { type Author, buildAuthorPath, type CommentedItem, localize } from "@/lib/authors";
import type { ActiveColumn } from "@/lib/columns";

interface ColumnViewProps {
  locale: string;
  column: ActiveColumn;
  /** Office or author name for the "A column by ..." line. */
  byName: string;
  city?: string;
  /** Avatar or logo for the header. */
  mark: ReactNode;
  draft?: boolean;
  /** Contact box (office) or links (author); first card of the sidebar. */
  contact?: ReactNode;
  people: Author[];
  /** Services of an office or specializations of an author. */
  listHeading: "services" | "specializations";
  list: string[];
  /** Paragraphs shown at the bottom of the main column. */
  about: string;
  commented: CommentedItem[];
  /** Hide the author line on rows when the column has one writer. */
  singleAuthor?: boolean;
}

/**
 * Office or author page shown as a column: newest article first, then the rest, with who writes
 * and how to reach them in a sidebar. Read-only; on mobile the articles come before the sidebar.
 */
export async function ColumnView({
  locale,
  column,
  byName,
  city,
  mark,
  draft,
  contact,
  people,
  listHeading,
  list,
  about,
  commented,
  singleAuthor,
}: ColumnViewProps) {
  const [t, tContent] = await Promise.all([
    getTranslations({ locale, namespace: "profiles" }),
    getTranslations({ locale, namespace: "content.layout" }),
  ]);
  const [latest, ...rest] = column.posts;
  const commentedElsewhere = commented.filter(
    (item) => item.section !== "blog" || !column.posts.some((post) => post.plSlug === item.plSlug),
  );
  const aboutParagraphs = about.split(/\n{2,}/);

  return (
    <main className="min-h-screen">
      {draft && <DraftNotice>{t("draftNotice")}</DraftNotice>}
      <ProfileHeader
        breadcrumbLabel={tContent("breadcrumb")}
        homeLabel={tContent("home")}
        homeHref={locale === "pl" ? "/" : `/${locale}`}
        name={column.name}
        mark={mark}
      >
        <p className="mt-2 text-lg text-slate-600">{column.tagline}</p>
        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
          <span>{t("columnBy", { name: byName })}</span>
          {city && (
            <span className="flex items-center gap-1.5">
              <ProfileIcon name="pin" className="h-4 w-4 text-slate-400" />
              {city}
            </span>
          )}
        </p>
      </ProfileHeader>

      <div className="mx-auto max-w-4xl px-4 pb-12 pt-10 md:px-6 md:pt-14">
        <div className="grid gap-x-14 gap-y-12 md:grid-cols-[minmax(0,1fr)_17rem]">
          <div className="md:col-start-1 md:row-start-1">
            {latest && (
              // Cancels the lead row's own padding so the tile lines up with the sidebar.
              <div className="-my-6 md:-my-8">
                <ContentRow
                  item={latest}
                  locale={locale}
                  section="blog"
                  variant="lead"
                  headingLevel="h2"
                  leadLabel={t("latestPost")}
                  showLeadAuthor={!singleAuthor}
                />
              </div>
            )}
            {rest.length > 0 && (
              <section className="mt-12">
                <h2 className={profileHeadingClasses}>{t("morePosts")}</h2>
                <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
                  {rest.map((item) => (
                    <li key={item.plSlug}>
                      <ContentRow
                        item={item}
                        locale={locale}
                        section="blog"
                        headingLevel="h3"
                        hideAuthor={singleAuthor}
                      />
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <ProfileArticles items={commentedElsewhere} locale={locale} heading="commentedGuides" />
          </div>

          <aside className="space-y-6 md:col-start-2 md:row-start-1 md:row-span-2 md:self-start">
            {contact}
            {people.length > 0 && (
              <section>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {t("columnAuthors")}
                </h2>
                <ul className="mt-4 space-y-4">
                  {people.map((person) => (
                    <li key={person.slug}>
                      <Link
                        href={buildAuthorPath(locale, person.slug)}
                        prefetch={false}
                        className="group flex items-center gap-3"
                      >
                        <AuthorAvatar name={person.name} photo={person.photo} size="sm" />
                        <span className="min-w-0">
                          <span className="block font-semibold leading-snug text-slate-900 group-hover:text-violet-700">
                            {person.name}
                          </span>
                          <span className="block text-sm text-slate-500">
                            {localize(person.role, locale)}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {list.length > 0 && (
              <section>
                <h2 className="font-display text-lg font-bold text-slate-900">{t(listHeading)}</h2>
                <ProfileCheckList items={list} narrow />
              </section>
            )}
            <a
              href={column.feedPath}
              className="flex items-center gap-2 text-sm font-semibold text-violet-600 underline-offset-2 hover:text-violet-700 hover:underline"
            >
              <ProfileIcon name="rss" className="h-4 w-4" />
              {t("followRss")}
            </a>
          </aside>

          <div className="md:col-start-1 md:row-start-2">
            <section>
              <h2 className={profileHeadingClasses}>
                {t(listHeading === "services" ? "aboutOffice" : "aboutAuthor")}
              </h2>
              <div className="mt-4 space-y-4 text-lg leading-relaxed text-slate-700">
                {aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
            <p className="mt-16 border-t border-slate-100 pt-6 text-xs text-slate-400">
              {t("disclosure")}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
