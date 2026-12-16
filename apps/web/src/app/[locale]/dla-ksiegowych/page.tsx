import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { withSiteSuffix } from "@/lib/page-title";
import { buildBreadcrumbSchema } from "@/lib/structured-data";
import { buildOfficesMailto, OFFICES_EMAIL } from "@/lib/office-mail";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { AuthorAvatar } from "@/components/author-avatar";
import { OfficeMark } from "@/components/office-mark";
import { ProfileIcon } from "@/components/profile-icons";
import { profileHeadingClasses } from "@/components/profile-layout";
import { TrackedAnchor } from "@/components/tracked-anchor";
import { LanguagePicker } from "../language-picker";

interface Props {
  params: Promise<{ locale: string }>;
}

interface TitledItem {
  title: string;
  body: string;
}

interface WayItem extends TitledItem {
  effort: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

const SLUG = "/dla-ksiegowych";
const BENEFIT_ICONS = ["pen", "user", "globe", "languages", "chart", "check"] as const;

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/40 focus-visible:ring-offset-2";
const secondaryButton =
  "inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-700 transition-colors hover:border-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/40 focus-visible:ring-offset-2";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "forOffices.meta" });

  const canonical = locale === "pl" ? SLUG : `/${locale}${SLUG}`;
  const title = withSiteSuffix(t("title"));
  const description = t("description");

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "x-default": SLUG,
        pl: SLUG,
        en: `/en${SLUG}`,
        uk: `/uk${SLUG}`,
      },
    },
    openGraph: { title, description, url: `https://ksefuj.to${canonical}`, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ForOfficesPage({ params }: Props) {
  const { locale } = await params;
  const [t, tNav, tProfiles] = await Promise.all([
    getTranslations({ locale, namespace: "forOffices" }),
    getTranslations({ locale, namespace: "content.layout" }),
    getTranslations({ locale, namespace: "profiles" }),
  ]);

  const home = locale === "pl" ? "/" : `/${locale}`;
  const mailto = buildOfficesMailto(t("mail.subject"), t("mail.body"));
  const ways = t.raw("ways.items") as WayItem[];
  const benefits = t.raw("benefits.items") as TitledItem[];
  const steps = t.raw("steps.items") as TitledItem[];
  const faqItems = t.raw("faq.items") as FaqItem[];
  const services = t.raw("preview.services") as string[];
  const track = (placement: "hero" | "cta") => ({
    event: "for_offices_contact_click",
    eventProps: { locale, placement },
  });

  const breadcrumbs = buildBreadcrumbSchema([
    { name: "ksefuj.to", path: home },
    { name: t("breadcrumb"), path: locale === "pl" ? SLUG : `/${locale}${SLUG}` },
  ]);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
  const sectionPadding = "py-12 md:py-20";
  // Sections alternate: violet hero, then white, tinted, white, tinted, white, tinted.
  const tinted = `border-y border-slate-100 bg-slate-50 ${sectionPadding}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
      <SiteHeader locale={locale} languagePicker={<LanguagePicker currentLocale={locale} />} />
      <main className="min-h-screen">
        <div className="border-b border-violet-100 bg-violet-50/70">
          <div className="mx-auto max-w-4xl px-4 pb-12 pt-8 md:px-6 md:pb-16">
            <Breadcrumbs
              label={tNav("breadcrumb")}
              items={[{ label: tNav("home"), href: home }, { label: t("breadcrumb") }]}
            />
            <h1 className="max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl">
              {t("hero.title")}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
              {t("hero.lead")}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <TrackedAnchor href={mailto} {...track("hero")} className={primaryButton}>
                <ProfileIcon name="mail" className="h-5 w-5" />
                {t("hero.cta")}
              </TrackedAnchor>
              <a href="#profil" className={secondaryButton}>
                {t("hero.secondaryCta")}
              </a>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              {t("hero.emailHint")}{" "}
              <span className="select-all font-medium text-slate-700">{OFFICES_EMAIL}</span>
            </p>
          </div>
        </div>

        <section aria-labelledby="ways-heading" className={sectionPadding}>
          <div className="mx-auto max-w-4xl px-4 md:px-6">
            <h2 id="ways-heading" className={profileHeadingClasses}>
              {t("ways.title")}
            </h2>
            <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {ways.map((way) => (
                <li
                  key={way.title}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 md:p-8"
                >
                  <h3 className="font-display text-xl font-bold text-slate-900">{way.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-slate-600">{way.body}</p>
                  <p className="mt-5">
                    <span className="inline-block rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
                      {way.effort}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="benefits-heading" className={tinted}>
          <div className="mx-auto max-w-4xl px-4 md:px-6">
            <h2 id="benefits-heading" className={profileHeadingClasses}>
              {t("benefits.title")}
            </h2>
            <ul className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
              {benefits.map((item, index) => (
                <li key={item.title} className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                    <ProfileIcon name={BENEFIT_ICONS[index % BENEFIT_ICONS.length]} />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 leading-relaxed text-slate-600">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="profil"
          aria-labelledby="preview-heading"
          className={`scroll-mt-24 ${sectionPadding}`}
        >
          <div className="mx-auto max-w-4xl px-4 md:px-6">
            <div className="flex flex-wrap items-center gap-3">
              <h2 id="preview-heading" className={profileHeadingClasses}>
                {t("preview.title")}
              </h2>
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600">
                {t("preview.label")}
              </span>
            </div>
            <p className="mt-3 max-w-2xl text-slate-600">{t("preview.lead")}</p>

            <figure className="mt-8 flex flex-col gap-3">
              <div className="rounded-xl border border-l-4 border-slate-200 border-l-violet-300 bg-white px-5 py-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-violet-700">
                  {tProfiles("commentLabel")}
                </p>
                <p className="mt-2 leading-relaxed text-slate-700">{t("preview.commentText")}</p>
                <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-3">
                  <AuthorAvatar name={t("preview.personName")} size="sm" />
                  <p className="min-w-0 text-sm text-slate-500">
                    <span className="font-semibold text-slate-900">{t("preview.personName")}</span>,{" "}
                    {t("preview.role")}, {t("preview.officeName")}
                  </p>
                </div>
              </div>
              <figcaption className="text-sm text-slate-500">
                {t("preview.commentCaption")}
              </figcaption>
            </figure>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <figure className="flex flex-col gap-3">
                <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="flex items-start gap-4">
                    <AuthorAvatar name={t("preview.personName")} size="md" />
                    <div className="min-w-0">
                      <p className="font-display text-lg font-bold leading-snug text-slate-900">
                        {t("preview.personName")}
                      </p>
                      <p className="text-sm text-slate-500">
                        {t("preview.role")}, {t("preview.officeName")}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 leading-relaxed text-slate-600">{t("preview.bio")}</p>
                  <p className="mt-5 border-t border-slate-100 pt-4 text-sm font-medium text-slate-800">
                    {t("preview.articleTitle")}
                  </p>
                </div>
                <figcaption className="text-sm text-slate-500">
                  {t("preview.authorCaption")}
                </figcaption>
              </figure>

              <figure className="flex flex-col gap-3">
                <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="flex items-center gap-4">
                    <OfficeMark name={t("preview.officeName")} size="md" />
                    <div className="min-w-0">
                      <p className="font-display text-lg font-bold leading-snug text-slate-900">
                        {t("preview.officeName")}
                      </p>
                      <p className="flex items-center gap-1.5 text-sm text-slate-500">
                        <ProfileIcon name="pin" className="h-4 w-4 text-slate-400" />
                        {t("preview.city")}
                      </p>
                    </div>
                  </div>
                  <ul className="mt-4 space-y-2 text-slate-600">
                    {services.map((service) => (
                      <li key={service} className="flex items-start gap-2.5">
                        <ProfileIcon name="check" className="mt-1 h-4 w-4 text-violet-500" />
                        {service}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-100 pt-4 text-sm text-slate-500">
                    {(["globe", "mail", "phone"] as const).map((icon) => (
                      <li key={icon} className="flex items-center gap-1.5">
                        <ProfileIcon name={icon} className="h-4 w-4 text-slate-400" />
                        {t(`preview.contact.${icon}`)}
                      </li>
                    ))}
                  </ul>
                </div>
                <figcaption className="text-sm text-slate-500">
                  {t("preview.officeCaption")}
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section aria-labelledby="steps-heading" className={tinted}>
          <div className="mx-auto max-w-4xl px-4 md:px-6">
            <h2 id="steps-heading" className={profileHeadingClasses}>
              {t("steps.title")}
            </h2>
            <ol role="list" className="mt-8 space-y-6">
              {steps.map((step, index) => (
                <li key={step.title} className="flex items-start gap-4">
                  <span
                    aria-hidden
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-100 font-display text-sm font-bold text-violet-700"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {step.title}
                    </h3>
                    <p className="mt-1 leading-relaxed text-slate-600">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="faq-heading" className={sectionPadding}>
          <div className="mx-auto max-w-4xl px-4 md:px-6">
            <h2 id="faq-heading" className={profileHeadingClasses}>
              {t("faq.title")}
            </h2>
            <dl className="mt-8 max-w-3xl space-y-6">
              {faqItems.map((item) => (
                <div key={item.question} className="space-y-2">
                  <dt className="text-base font-bold text-slate-900">{item.question}</dt>
                  <dd className="leading-relaxed text-slate-600">{item.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="cta-heading" className={tinted}>
          <div className="mx-auto max-w-4xl px-4 md:px-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
              <h2 id="cta-heading" className={profileHeadingClasses}>
                {t("cta.title")}
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">{t("cta.body")}</p>
              <TrackedAnchor href={mailto} {...track("cta")} className={`mt-6 ${primaryButton}`}>
                <ProfileIcon name="mail" className="h-5 w-5" />
                {t("cta.button")}
              </TrackedAnchor>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
