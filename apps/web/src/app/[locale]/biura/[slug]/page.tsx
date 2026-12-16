import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { withSiteSuffix } from "@/lib/page-title";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AuthorAvatar } from "@/components/author-avatar";
import { DraftNotice } from "@/components/draft-notice";
import { OfficeMark } from "@/components/office-mark";
import { ProfileIcon } from "@/components/profile-icons";
import {
  ProfileCheckList,
  ProfileHeader,
  profileHeadingClasses,
} from "@/components/profile-layout";
import { ProfileArticles } from "@/components/profile-articles";
import { ColumnView } from "@/components/column-view";
import { OfficeContactCard } from "@/components/office-contact-card";
import {
  buildAuthorPath,
  buildOfficePath,
  clipDescription,
  getOffice,
  listCommentedByOffice,
  listOffices,
  listOfficeTeam,
  listPostsByOffice,
  localize,
} from "@/lib/authors";
import { resolveColumn } from "@/lib/columns";
import { buildAccountingServiceSchema, buildBreadcrumbSchema } from "@/lib/structured-data";
import { LanguagePicker } from "../../language-picker";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return (await listOffices()).map((office) => ({ slug: office.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const office = await getOffice(slug);
  if (!office) {
    return {};
  }

  const canonical = buildOfficePath(locale, slug);
  const column = await resolveColumn(locale, { kind: "office", office });
  const title = withSiteSuffix(column ? column.name : `${office.name}, ${office.city}`);
  const description = column
    ? clipDescription(column.tagline)
    : clipDescription(localize(office.description, locale));

  return {
    title,
    description,
    ...(office.draft ? { robots: { index: false, follow: false } } : {}),
    alternates: {
      canonical,
      languages: {
        "x-default": buildOfficePath("pl", slug),
        pl: buildOfficePath("pl", slug),
        en: buildOfficePath("en", slug),
        uk: buildOfficePath("uk", slug),
      },
      ...(column
        ? { types: { "application/rss+xml": [{ url: column.feedPath, title: column.name }] } }
        : {}),
    },
    openGraph: {
      title,
      description,
      url: `https://ksefuj.to${canonical}`,
      type: "website",
    },
    twitter: { card: "summary", title, description },
  };
}

export default async function OfficePage({ params }: Props) {
  const { locale, slug } = await params;
  const office = await getOffice(slug);
  if (!office) {
    notFound();
  }

  const [t, tContent, team, posts, commented, column] = await Promise.all([
    getTranslations({ locale, namespace: "profiles" }),
    getTranslations({ locale, namespace: "content.layout" }),
    listOfficeTeam(slug),
    listPostsByOffice(locale, slug),
    listCommentedByOffice(locale, slug),
    resolveColumn(locale, { kind: "office", office }),
  ]);
  const commentedElsewhere = commented.filter(
    (item) => item.section !== "blog" || !posts.some((post) => post.plSlug === item.plSlug),
  );

  const urlPath = buildOfficePath(locale, slug);
  const description = localize(office.description, locale);
  const services = localize(office.services, locale);

  const schema = buildAccountingServiceSchema({
    urlPath,
    locale,
    name: office.name,
    description: clipDescription(description, 300),
    city: office.city,
    website: office.website,
    email: office.email,
    phone: office.phone,
    logo: office.logo,
    services,
  });
  const breadcrumbs = buildBreadcrumbSchema([
    { name: "ksefuj.to", path: locale === "pl" ? "/" : `/${locale}` },
    { name: office.name, path: urlPath },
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
          byName={office.name}
          city={office.city}
          mark={<OfficeMark name={office.name} logo={office.logo} size="lg" />}
          draft={office.draft}
          contact={<OfficeContactCard office={office} locale={locale} />}
          people={team}
          listHeading="services"
          list={services}
          about={description}
          commented={commented}
        />
      ) : (
        <main className="min-h-screen">
          {office.draft && <DraftNotice>{t("draftNotice")}</DraftNotice>}
          <ProfileHeader
            breadcrumbLabel={tContent("breadcrumb")}
            homeLabel={tContent("home")}
            homeHref={locale === "pl" ? "/" : `/${locale}`}
            name={office.name}
            mark={<OfficeMark name={office.name} logo={office.logo} size="lg" />}
          >
            <p className="mt-2 flex items-center gap-1.5 text-lg text-slate-600">
              <ProfileIcon name="pin" className="text-slate-400" />
              {office.city}
            </p>
          </ProfileHeader>

          <div className="mx-auto max-w-4xl px-4 pb-12 pt-10 md:px-6 md:pt-14">
            <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_17rem] md:gap-14">
              <div>
                <p className="text-lg leading-relaxed text-slate-700">{description}</p>
                {services.length > 0 && (
                  <section className="mt-10">
                    <h2 className={profileHeadingClasses}>{t("services")}</h2>
                    <ProfileCheckList items={services} />
                  </section>
                )}
              </div>

              <OfficeContactCard office={office} locale={locale} />
            </div>

            {team.length > 0 && (
              <section className="mt-16">
                <h2 className={profileHeadingClasses}>{t("team")}</h2>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {team.map((member) => (
                    <li key={member.slug}>
                      <Link
                        href={buildAuthorPath(locale, member.slug)}
                        prefetch={false}
                        className="group flex h-full items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-violet-300"
                      >
                        <AuthorAvatar name={member.name} photo={member.photo} size="md" />
                        <span className="min-w-0">
                          <span className="block font-display text-lg font-bold leading-snug text-slate-900 group-hover:text-violet-700">
                            {member.name}
                          </span>
                          <span className="block text-sm text-slate-500">
                            {localize(member.role, locale)}
                          </span>
                          <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                            {localize(member.bio, locale)}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <ProfileArticles items={posts} locale={locale} />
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
