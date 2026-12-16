import { getTranslations } from "next-intl/server";
import { NewsletterForm } from "@/components/newsletter-form";

/** Newsletter signup card shown beside the homepage masthead. Copy comes from `landing.newsletter`. */
export async function HeroNewsletter({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "landing.newsletter" });

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="font-display text-lg font-bold tracking-tight text-slate-900">{t("title")}</h2>
      <p className="mb-4 mt-1 text-sm text-slate-600">{t("subtitle")}</p>
      <NewsletterForm placement="hero" />
    </div>
  );
}
