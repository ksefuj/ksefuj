import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { withSiteSuffix } from "@/lib/page-title";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AuthorAvatar } from "@/components/author-avatar";
import { ColumnView } from "@/components/column-view";
import { DraftNotice } from "@/components/draft-notice";
import { OfficeMark } from "@/components/office-mark";
import { ProfileIcon } from "@/components/profile-icons";
import {
  ProfileCheckList,
  ProfileHeader,
  profileHeadingClasses,
} from "@/components/profile-layout";
import { ProfileArticles } from "@/components/profile-articles";
import { TrackedAnchor } from "@/components/tracked-anchor";
import {
  buildAuthorPath,
  buildOfficePath,
  clipDescription,
  getAuthor,
  getOffice,
  listAuthors,
  listCommentedByAuthor,
  listPostsByAuthor,
  localize,
} from "@/lib/authors";
import { resolveColumn } from "@/lib/columns";
import { buildBreadcrumbSchema, buildProfilePageSchema } from "@/lib/structured-data";
import { LanguagePicker } from "../../language-picker";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return (await listAuthors()).map((author) => ({ slug: author.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const author = await getAuthor(slug);
  if (!author) {
    return {};
  }

  const canonical = buildAuthorPath(locale, slug);
  const column = author.office ? null : await resolveColumn(locale, { kind: "author", author });
  const title = withSiteSuffix(
    column ? column.name : `${author.name}, ${localize(author.role, locale)}`,
  );
  const description = clipDescription(column ? column.tagline : localize(author.bio, locale));

  return {
    title,
    description,
    ...(author.draft ? { robots: { index: false, follow: false } } : {}),
    alternates: {
      canonical,
      languages: {
        "x-default": buildAuthorPath("pl", slug),
        pl: buildAuthorPath("pl", slug),
        en: buildAuthorPath("en", slug),
        uk: buildAuthorPath("uk", slug),
      },
      ...(column
        ? { types: { "application/rss+xml": [{ url: column.feedPath, title: column.name }] } }
        : {}),
    },
    openGraph: {
      title,
      description,
      url: `https://ksefuj.to${canonical}`,
      type: "profile",
    },
    twitter: { card: "summary", title, description },
  };
}

export default async function AuthorPage({ params }: Props) {
  const { locale, slug } = await params;
  const author = await getAuthor(slug);
  if (!author) {
    notFound();
  }

  const [t, tContent, office, posts, commented, column] = await Promise.all([
    getTranslations({ locale, namespace: "profiles" }),
    getTranslations({ locale, namespace: "content.layout" }),
    author.office ? getOffice(author.office) : null,
    listPostsByAuthor(locale, slug),
    listCommentedByAuthor(locale, slug),
    author.office ? null : resolveColumn(locale, { kind: "author", author }),
  ]);
  // Posts the author wrote already sit in the list above.
  const commentedElsewhere = commented.filter(
    (item) => item.section !== "blog" || !posts.some((post) => post.plSlug === item.plSlug),
  );

  const urlPath = buildAuthorPath(locale, slug);
  const role = localize(author.role, locale);
  const specializations = localize(author.specializations, locale);
  const bioParagraphs = localize(author.bio, locale).split(/\n{2,}/);
  const languageNames = author.languages.map((code) => t(`languageNames.${code}`)).join(", ");
  const profileLinks = [
    author.links?.linkedin && {
      href: author.links.linkedin,
      label: t("linkedin"),
      icon: "linkedin" as const,
    },
    author.links?.website && {
      href: author.links.website,
      label: t("website"),
      icon: "globe" as const,
    },
  ].filter((link) => !!link);

  const schema = buildProfilePageSchema({
    urlPath,
    locale,
    name: author.name,
    jobTitle: role,
    description: clipDescription(localize(author.bio, locale), 300),
    image: author.photo,
    sameAs: profileLinks.map((link) => link.href),
    languages: author.languages,
    knowsAbout: specializations,
    office: office ? { name: office.name, url: office.website } : undefined,
  });
  const breadcrumbs = buildBreadcrumbSchema([
    { name: "ksefuj.to", path: locale === "pl" ? "/" : `/${locale}` },
    { name: author.name, path: urlPath },
  ]);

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
      <SiteHeader locale={locale} languagePicker={<LanguagePicker currentLocale={locale} />} />
      {column ? (
        <ColumnView
          locale={locale}
          column={column}
          byName={author.name}
          mark={
            <AuthorAvatar
              name={author.name}
              photo={author.photo}
              size="lg"
              className="shadow-sm ring-4 ring-white"
            />
          }
          draft={author.draft}
          contact={
            profileLinks.length > 0 ? (
              <div className="flex flex-col gap-3">
                {profileLinks.map((link) => (
                  <TrackedAnchor
                    key={link.href}
                    href={link.href}
                    external
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-violet-300 hover:text-violet-700"
                  >
                    <ProfileIcon name={link.icon} className="h-4 w-4" />
                    {link.label}
                  </TrackedAnchor>
                ))}
              </div>
            ) : null
          }
          people={[]}
          listHeading="specializations"
          list={specializations}
          about={localize(author.bio, locale)}
          commented={commented}
          singleAuthor
        />
      ) : (
        <main className="min-h-screen">
          {author.draft && <DraftNotice>{t("draftNotice")}</DraftNotice>}
          <ProfileHeader
            breadcrumbLabel={tContent("breadcrumb")}
            homeLabel={tContent("home")}
            homeHref={locale === "pl" ? "/" : `/${locale}`}
            name={author.name}
            mark={
              <AuthorAvatar
                name={author.name}
                photo={author.photo}
                size="lg"
                className="shadow-sm ring-4 ring-white"
              />
            }
          >
            <p className="mt-2 text-lg text-slate-600">
              {role}
              {office && (
                <>
                  {", "}
                  <Link
                    href={buildOfficePath(locale, office.slug)}
                    className="font-medium text-violet-700 underline-offset-4 hover:underline"
                  >
                    {office.name}
                  </Link>
                </>
              )}
            </p>
            {profileLinks.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-3">
                {profileLinks.map((link) => (
                  <TrackedAnchor
                    key={link.href}
                    href={link.href}
                    external
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-violet-300 hover:text-violet-700"
                  >
                    <ProfileIcon name={link.icon} className="h-4 w-4" />
                    {link.label}
                  </TrackedAnchor>
                ))}
              </div>
            )}
          </ProfileHeader>

          <div className="mx-auto max-w-4xl px-4 pb-12 pt-10 md:px-6 md:pt-14">
            <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_17rem] md:gap-14">
              <div>
                <div className="space-y-4 text-lg leading-relaxed text-slate-700">
                  {bioParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {specializations.length > 0 && (
                  <section className="mt-10">
                    <h2 className={profileHeadingClasses}>{t("specializations")}</h2>
                    <ProfileCheckList items={specializations} />
                  </section>
                )}
              </div>

              <div className="space-y-6">
                {office && (
                  <Link
                    href={buildOfficePath(locale, office.slug)}
                    prefetch={false}
                    className="group block rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-violet-300"
                  >
                    <OfficeMark name={office.name} logo={office.logo} />
                    <span className="mt-4 block font-display text-lg font-bold leading-snug text-slate-900">
                      {office.name}
                    </span>
                    <span className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-500">
                      <ProfileIcon name="pin" className="h-4 w-4" />
                      {office.city}
                    </span>
                    <span className="mt-5 block border-t border-slate-100 pt-4 text-sm font-semibold text-violet-600 group-hover:text-violet-700">
                      {t("viewOffice")} <span aria-hidden>→</span>
                    </span>
                  </Link>
                )}
                {languageNames && (
                  <div className="flex items-start gap-3 px-1 text-sm">
                    <ProfileIcon name="languages" className="text-slate-400" />
                    <div>
                      <h2 className="font-semibold text-slate-900">{t("languages")}</h2>
                      <p className="mt-0.5 text-slate-600">{languageNames}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <ProfileArticles items={posts} locale={locale} hideAuthor />
            <ProfileArticles items={commentedElsewhere} locale={locale} heading="commentedGuides" />

            <p className="mt-16 border-t border-slate-100 pt-6 text-xs text-slate-400">
              {t("disclosure")}
            </p>
          </div>
        </main>
      )}
      <SiteFooter />
    </>
  );
}
