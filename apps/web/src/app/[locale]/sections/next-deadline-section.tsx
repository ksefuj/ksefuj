import { buildContentPath, listContentItemsUnified } from "@/lib/content";
import { forHomepage } from "@/lib/homepage-content";
import { KSEF_MILESTONES, type MilestoneId } from "@/lib/ksef-calendar";
import { NextDeadline } from "./next-deadline";

/** Server wrapper for the "next deadline" banner: resolves each milestone's article per locale. */
export async function NextDeadlineSection({ locale }: { locale: string }) {
  const posts = await forHomepage(await listContentItemsUnified(locale, "blog"));
  const articles: Partial<Record<MilestoneId, { href: string; title: string }>> = {};

  for (const milestone of KSEF_MILESTONES) {
    const article = milestone.articlePlSlug
      ? posts.find((p) => p.plSlug === milestone.articlePlSlug)
      : undefined;
    if (article) {
      articles[milestone.id] = {
        href: buildContentPath(article.contentLocale, "blog", article.frontmatter.slug),
        title: article.frontmatter.title,
      };
    }
  }

  return <NextDeadline articles={articles} renderedAt={new Date().toISOString()} />;
}
