import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { withSiteSuffix } from "@/lib/page-title";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SectionContainer } from "@/components/section-container";
import { buildWebApplicationSchema } from "@/lib/structured-data";
import { buildContentPath, listContentItemsUnified } from "@/lib/content";
import { CHECK_ARTICLES } from "@/lib/ksef-check";
import { LanguagePicker } from "../language-picker";
import { ScopedMessages } from "@/components/scoped-messages";
import { type CheckArticle, KsefCheckTool } from "./ksef-check-tool";

interface Props {
  params: Promise<{ locale: string }>;
}

interface TitledItem {
  title: string;
  text: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ksefCheck" });

  const canonical = locale === "pl" ? "/czy-musze-ksef" : `/${locale}/czy-musze-ksef`;
  const title = withSiteSuffix(t("metaTitle"));
  const description = t("metaDescription");

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "x-default": "/czy-musze-ksef",
        pl: "/czy-musze-ksef",
        en: "/en/czy-musze-ksef",
        uk: "/uk/czy-musze-ksef",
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

export default async function KsefCheckPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ksefCheck" });

  const p = locale === "pl" ? "" : `/${locale}`;
  const exceptions = t.raw("exceptions.items") as TitledItem[];
  const faqItems = t.raw("faq.items") as FaqItem[];

  const [blog, guides] = await Promise.all([
    listContentItemsUnified(locale, "blog"),
    listContentItemsUnified(locale, "guides"),
  ]);
  const articles: Record<string, CheckArticle> = {};
  for (const { section, plSlug } of CHECK_ARTICLES) {
    const item = (section === "blog" ? blog : guides).find((i) => i.plSlug === plSlug);
    if (item) {
      articles[plSlug] = {
        href: buildContentPath(item.contentLocale, section, item.frontmatter.slug),
        title: item.frontmatter.title,
        contentLocale: item.contentLocale,
      };
    }
  }

  const appSchema = buildWebApplicationSchema(
    t("title"),
    t("metaDescription"),
    `${p}/czy-musze-ksef`,
    locale,
  );
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
      <SiteHeader locale={locale} languagePicker={<LanguagePicker currentLocale={locale} />} />
      <main className="min-h-screen">
        <SectionContainer>
          <div className="space-y-12">
            <div className="space-y-8">
              <div className="space-y-3">
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 font-display">
                  {t("title")}
                </h1>
                <p className="text-lg text-slate-600 max-w-2xl">{t("intro")}</p>
              </div>
              <ScopedMessages locale={locale} namespaces={["ksefCheck.form"]}>
                <KsefCheckTool locale={locale} articles={articles} />
              </ScopedMessages>
            </div>

            <section className="space-y-6 pt-8 border-t border-slate-100">
              <div className="space-y-2">
                <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
                  {t("exceptions.title")}
                </h2>
                <p className="text-slate-600 max-w-2xl">{t("exceptions.intro")}</p>
              </div>
              <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {exceptions.map((item) => (
                  <li
                    key={item.title}
                    className="space-y-2 rounded-2xl border border-slate-200 bg-white p-6"
                  >
                    <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                    <p className="text-sm text-slate-600">{item.text}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-6">
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
                {t("faq.title")}
              </h2>
              <dl className="space-y-6">
                {faqItems.map((item) => (
                  <div key={item.question} className="space-y-2">
                    <dt className="text-base font-bold text-slate-900">{item.question}</dt>
                    <dd className="text-slate-600 leading-relaxed">{item.answer}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </SectionContainer>
      </main>
      <SiteFooter />
    </>
  );
}
