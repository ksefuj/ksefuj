import { getTranslations } from "next-intl/server";
import { NewsletterForm } from "@/components/newsletter-form";
import { type ContentTopic, isContentTopic } from "@/lib/topics";

/** Non-KSeF topics: change-alert copy instead of the KSeF wording. */
const CHANGE_ALERT_TOPICS: readonly ContentTopic[] = ["taxes", "zus", "formalities"];

function copyKeyFor(topic: unknown): "deadlines" | "changeAlert" | undefined {
  if (!isContentTopic(topic)) {
    return undefined;
  }
  if (topic === "deadlines") {
    return "deadlines";
  }
  return CHANGE_ALERT_TOPICS.includes(topic) ? "changeAlert" : undefined;
}

/**
 * Inline newsletter signup right after a blog post or guide. Deadline articles and non-KSeF
 * topics get dedicated copy.
 */
export async function ArticleNewsletter({ locale, topic }: { locale: string; topic?: unknown }) {
  const t = await getTranslations({ locale, namespace: "content.newsletter" });
  const isDeadlines = isContentTopic(topic) && topic === "deadlines";
  const copyKey = copyKeyFor(topic);

  return (
    <section
      aria-labelledby="article-newsletter-heading"
      className="mt-12 border-t border-slate-200 pt-8"
    >
      <h2
        id="article-newsletter-heading"
        className="mb-1 font-display text-xl font-bold tracking-tight text-slate-900"
      >
        {copyKey ? t(`${copyKey}.title`) : t("title")}
      </h2>
      <p className="mb-4 max-w-xl text-slate-600">{copyKey ? t(`${copyKey}.text`) : t("text")}</p>
      <NewsletterForm
        placement="article"
        buttonText={isDeadlines ? t("deadlines.button") : undefined}
      />
    </section>
  );
}
