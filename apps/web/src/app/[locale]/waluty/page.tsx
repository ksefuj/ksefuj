import type { Metadata } from "next";
import { withSiteSuffix } from "@/lib/page-title";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SectionContainer } from "@/components/section-container";
import { buildWebApplicationSchema } from "@/lib/structured-data";
import { buildContentPath, getContentItem } from "@/lib/content";
import { LanguagePicker } from "../language-picker";
import { ScopedMessages } from "@/components/scoped-messages";
import { RateCalculator } from "./rate-calculator";
import { WalutyExplainer } from "./explainer";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const tContent = await getTranslations({ locale, namespace: "content.waluty" });

  const canonical = locale === "pl" ? "/waluty" : `/${locale}/waluty`;
  const title = withSiteSuffix(tContent("title"));
  const description = tContent("metaDescription");

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "x-default": "/waluty",
        pl: "/waluty",
        en: "/en/waluty",
        uk: "/uk/waluty",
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

const RELATED_SLUGS = ["faktura-zagraniczna-ksef", "ksef-dla-jdg"] as const;

export default async function WalutyPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "content.waluty" });

  const urlPath = locale === "pl" ? "/waluty" : `/${locale}/waluty`;
  const structuredData = buildWebApplicationSchema(
    t("title"),
    t("metaDescription"),
    urlPath,
    locale,
  );

  const relatedArticles = await Promise.all(
    RELATED_SLUGS.map(async (plSlug) => {
      const plItem = await getContentItem("pl", "blog", plSlug);
      if (!plItem) {
        return null;
      }

      if (locale !== "pl") {
        const translatedSlug = plItem.frontmatter.translations?.[locale as "en" | "uk"];
        if (translatedSlug) {
          const translated = await getContentItem(locale, "blog", translatedSlug);
          if (translated) {
            return {
              title: translated.frontmatter.title,
              description: translated.frontmatter.description,
              href: buildContentPath(locale, "blog", translated.frontmatter.slug),
            };
          }
        }
      }

      return {
        title: plItem.frontmatter.title,
        description: plItem.frontmatter.description,
        href: buildContentPath("pl", "blog", plItem.frontmatter.slug),
      };
    }),
  );

  const articles = relatedArticles.flatMap((a) => (a ? [a] : []));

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
            <div className="space-y-8">
              <div className="space-y-3">
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
                  {t("title")}
                </h1>
                <p className="text-lg text-slate-600 max-w-2xl">{t("description")}</p>
              </div>
              <div className="space-y-2">
                <ScopedMessages locale={locale} namespaces={["content.waluty"]}>
                  <RateCalculator />
                </ScopedMessages>
                <a
                  href="https://nbp.pl/statystyka-i-sprawozdawczosc/kursy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-violet-600 hover:text-violet-700 underline transition-colors"
                >
                  {t("source")}
                </a>
              </div>
            </div>

            <WalutyExplainer locale={locale} />

            {articles.length > 0 && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-slate-900">{t("relatedArticles")}</h2>
                <div className="grid gap-6 sm:grid-cols-2">
                  {articles.map((article) => (
                    <Link
                      key={article.href}
                      href={article.href}
                      className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <div>
                        <p className="text-base font-bold leading-snug text-slate-900 group-hover:text-violet-700 transition-colors">
                          {article.title}
                        </p>
                        <p className="mt-2 text-sm text-slate-500 line-clamp-2">
                          {article.description}
                        </p>
                      </div>
                      <span className="mt-4 text-sm font-medium text-violet-600 group-hover:text-violet-700">
                        {t("readMore")}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </SectionContainer>
      </main>
      <SiteFooter />
    </>
  );
}
