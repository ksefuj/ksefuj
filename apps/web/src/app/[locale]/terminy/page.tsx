import type { Metadata } from "next";
import { withSiteSuffix } from "@/lib/page-title";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SectionContainer } from "@/components/section-container";
import { buildWebApplicationSchema } from "@/lib/structured-data";
import { buildContentPath, getContentItem } from "@/lib/content";
import { DEADLINES_CHECKED_ON, DEADLINES_POST_SLUG } from "@/lib/tax-deadlines";
import { LanguagePicker } from "../language-picker";
import { ScopedMessages } from "@/components/scoped-messages";
import { TerminyCalendar } from "./terminy-calendar";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "content.terminy" });

  const canonical = locale === "pl" ? "/terminy" : `/${locale}/terminy`;
  const title = withSiteSuffix(t("metaTitle"));
  const description = t("metaDescription");

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "x-default": "/terminy",
        pl: "/terminy",
        en: "/en/terminy",
        uk: "/uk/terminy",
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

/** The post with sources, in the reader's language when it has been translated. */
async function resolvePostHref(locale: string): Promise<string> {
  if (locale !== "pl") {
    const plItem = await getContentItem("pl", "blog", DEADLINES_POST_SLUG);
    const translatedSlug = plItem?.frontmatter.translations?.[locale as "en" | "uk"];
    if (translatedSlug) {
      const translated = await getContentItem(locale, "blog", translatedSlug);
      if (translated) {
        return buildContentPath(locale, "blog", translated.frontmatter.slug);
      }
    }
  }
  return buildContentPath("pl", "blog", DEADLINES_POST_SLUG);
}

export default async function TerminyPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "content.terminy" });

  const urlPath = locale === "pl" ? "/terminy" : `/${locale}/terminy`;
  const structuredData = buildWebApplicationSchema(
    t("title"),
    t("metaDescription"),
    urlPath,
    locale,
  );
  const postHref = await resolvePostHref(locale);

  const checked = new Date(`${DEADLINES_CHECKED_ON}T12:00:00Z`);
  const checkedOn = t("footer.checkedOn", {
    date: `${checked.getUTCDate()} ${t(`months.genitive.${checked.getUTCMonth() + 1}`)} ${checked.getUTCFullYear()}`,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader locale={locale} languagePicker={<LanguagePicker currentLocale={locale} />} />
      <main className="min-h-screen">
        <SectionContainer>
          <div className="space-y-12">
            <div className="space-y-3">
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
                {t("title")}
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl">{t("intro")}</p>
              <p className="text-sm text-slate-500 max-w-2xl">
                {t("scope")} {t("privacy")}
              </p>
            </div>

            <ScopedMessages locale={locale} namespaces={["content.terminy"]}>
              <TerminyCalendar postHref={postHref} />
            </ScopedMessages>

            <div className="space-y-3 border-t border-slate-200 pt-6 text-sm text-slate-500 max-w-2xl">
              <p>{t("shiftRule")}</p>
              <p>
                {checkedOn} {t("footer.disclaimer")}
              </p>
              <p>
                {t.rich("footer.sources", {
                  link: (chunks) => (
                    <Link
                      href={postHref}
                      className="text-violet-600 hover:text-violet-700 underline transition-colors"
                    >
                      {chunks}
                    </Link>
                  ),
                })}
              </p>
            </div>
          </div>
        </SectionContainer>
      </main>
      <SiteFooter />
    </>
  );
}
