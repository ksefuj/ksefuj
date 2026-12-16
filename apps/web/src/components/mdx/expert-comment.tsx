import type { ReactNode } from "react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { AuthorAvatar } from "@/components/author-avatar";
import { TrackedLink } from "@/components/tracked-link";
import { buildAuthorPath, buildOfficePath, getAuthor, getOffice, localize } from "@/lib/authors";
import { isValidIsoDay } from "@/lib/expert-comments";

interface ExpertCommentProps {
  /** Slug of the author profile (`content/authors/<slug>.json`). */
  author: string;
  /** Day the author wrote or approved the comment, `YYYY-MM-DD`. */
  date: string;
  /** Bound by compileMDXContent; defaults to Polish */
  locale?: string;
  children: ReactNode;
}

/**
 * A short comment by a named expert inside a guide or post. Renders nothing when the author does
 * not exist or is a hidden draft, so a comment never appears under a name that has no profile page.
 * Prose margins and link styles are neutralised in `.expert-comment` (globals.css).
 */
export async function ExpertComment({
  author: slug,
  date,
  locale = "pl",
  children,
}: ExpertCommentProps) {
  const author = await getAuthor(slug);
  if (!author) {
    return null;
  }
  const [t, office] = await Promise.all([
    getTranslations({ locale, namespace: "profiles" }),
    author.office ? getOffice(author.office) : null,
  ]);
  const dateText = isValidIsoDay(date)
    ? new Date(`${date}T00:00:00Z`).toLocaleDateString(locale, {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
      })
    : null;

  return (
    <aside
      aria-label={`${t("commentLabel")}: ${author.name}`}
      className="expert-comment not-prose my-8 rounded-xl border border-l-4 border-slate-200 border-l-violet-300 bg-white px-5 py-4"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-violet-700">
        {t("commentLabel")}
        {dateText && (
          <>
            <span aria-hidden className="mx-1.5 font-normal text-slate-400">
              ·
            </span>
            <time
              dateTime={date}
              className="font-normal normal-case tracking-normal text-slate-500"
            >
              {dateText}
            </time>
          </>
        )}
      </p>
      <div className="mt-2 text-base leading-relaxed text-slate-700">{children}</div>
      <footer className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-3">
        <AuthorAvatar name={author.name} photo={author.photo} size="sm" />
        <p className="min-w-0 text-sm text-slate-500">
          <TrackedLink
            href={buildAuthorPath(locale, author.slug)}
            prefetch={false}
            className="font-semibold text-slate-900! hover:text-violet-700!"
            event="author_profile_click"
            eventProps={{ locale, slug: author.slug, placement: "comment" }}
          >
            {author.name}
          </TrackedLink>
          {", "}
          {localize(author.role, locale)}
          {office && (
            <>
              {", "}
              <Link href={buildOfficePath(locale, office.slug)} prefetch={false}>
                {office.name}
              </Link>
            </>
          )}
        </p>
      </footer>
    </aside>
  );
}
