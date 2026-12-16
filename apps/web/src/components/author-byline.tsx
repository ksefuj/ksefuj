import Link from "next/link";
import { AuthorAvatar } from "@/components/author-avatar";
import { TrackedLink } from "@/components/tracked-link";
import {
  type Author,
  buildAuthorPath,
  buildOfficePath,
  localize,
  type Office,
} from "@/lib/authors";

interface AuthorBylineProps {
  author: Author;
  office: Office | null;
  locale: string;
}

/** Under the post title: who wrote it, with the name as the highlight. */
export async function AuthorByline({ author, office, locale }: AuthorBylineProps) {
  return (
    <div className="flex items-center gap-4">
      <AuthorAvatar name={author.name} photo={author.photo} size="md" />
      <div className="min-w-0">
        <p className="font-display text-lg font-bold leading-snug text-slate-900">
          <TrackedLink
            href={buildAuthorPath(locale, author.slug)}
            prefetch={false}
            className="underline-offset-4 hover:text-violet-700 hover:underline"
            event="author_profile_click"
            eventProps={{ locale, slug: author.slug, placement: "byline" }}
          >
            {author.name}
          </TrackedLink>
        </p>
        <p className="text-sm leading-snug text-slate-500">
          {localize(author.role, locale)}
          {office && (
            <>
              {", "}
              <Link
                href={buildOfficePath(locale, office.slug)}
                prefetch={false}
                className="font-medium text-violet-600 underline-offset-2 hover:text-violet-700 hover:underline"
              >
                {office.name}
              </Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
