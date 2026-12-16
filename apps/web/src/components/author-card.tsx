import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { AuthorAvatar } from "@/components/author-avatar";
import { TrackedLink } from "@/components/tracked-link";
import {
  type Author,
  buildAuthorPath,
  buildOfficePath,
  localize,
  type Office,
} from "@/lib/authors";

interface AuthorCardProps {
  author: Author;
  office: Office | null;
  locale: string;
}

/** After the article: the person behind it, with their bio and links to their pages. */
export async function AuthorCard({ author, office, locale }: AuthorCardProps) {
  const t = await getTranslations({ locale, namespace: "profiles" });
  return (
    <aside
      aria-label={author.name}
      className="mt-10 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:gap-6 md:p-8"
    >
      <AuthorAvatar name={author.name} photo={author.photo} size="md" />
      <div className="min-w-0 flex-1 space-y-3">
        <div>
          <p className="font-display text-xl font-bold leading-snug text-slate-900">
            {author.name}
          </p>
          <p className="text-sm text-slate-500">
            {localize(author.role, locale)}
            {office && (
              <>
                {", "}
                <Link
                  href={buildOfficePath(locale, office.slug)}
                  prefetch={false}
                  className="underline-offset-2 hover:text-violet-700 hover:underline"
                >
                  {office.name}
                </Link>
              </>
            )}
          </p>
        </div>
        <p className="text-base leading-relaxed text-slate-600">{localize(author.bio, locale)}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
          <TrackedLink
            href={buildAuthorPath(locale, author.slug)}
            prefetch={false}
            className="text-violet-600 hover:text-violet-700 hover:underline underline-offset-2"
            event="author_profile_click"
            eventProps={{ locale, slug: author.slug, placement: "card" }}
          >
            {t("viewProfile")}
          </TrackedLink>
          {office && (
            <Link
              href={buildOfficePath(locale, office.slug)}
              prefetch={false}
              className="text-violet-600 hover:text-violet-700 hover:underline underline-offset-2"
            >
              {t("viewOffice")}
            </Link>
          )}
        </div>
      </div>
    </aside>
  );
}
