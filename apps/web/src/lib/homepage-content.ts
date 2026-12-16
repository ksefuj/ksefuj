import { type Frontmatter, listContentItems } from "./content";

/**
 * HOMEPAGE RULE (owner's requirement): no partner content on the homepage, published or not.
 *
 * Any post credited to an author (`frontmatter.author`, read from the Polish source) is left out
 * of every homepage section: recent activity, featured, latest, next deadline, calendar and topic
 * hubs with their counts. Such posts stay on /blog, in the RSS feeds, in "read next", on topic
 * pages and on the author and office pages.
 *
 * Removing or loosening this rule is the owner's decision. Do not change it without being asked.
 */
export function isPartnerContent(
  item: { plSlug: string; frontmatter: Pick<Frontmatter, "author"> },
  partnerPlSlugs: ReadonlySet<string> = new Set(),
): boolean {
  return Boolean(item.frontmatter.author) || partnerPlSlugs.has(item.plSlug);
}

/** Drops partner content from a homepage list (see `isPartnerContent`). */
export function excludePartnerContent<
  T extends { plSlug: string; frontmatter: Pick<Frontmatter, "author"> },
>(items: readonly T[], partnerPlSlugs: ReadonlySet<string> = new Set()): T[] {
  return items.filter((item) => !isPartnerContent(item, partnerPlSlugs));
}

/**
 * Slugs of Polish source blog posts that carry an author. Translations do not repeat the
 * author, so homepage lists check their `plSlug` against this set.
 */
export async function listPartnerPlSlugs(): Promise<Set<string>> {
  const slugs = new Set<string>();
  for (const item of await listContentItems("pl", "blog", { includeDrafts: true })) {
    if (item.frontmatter.author) {
      slugs.add(item.frontmatter.slug);
    }
  }
  return slugs;
}

/** Convenience for homepage sections: the list without partner content. */
export async function forHomepage<
  T extends { plSlug: string; frontmatter: Pick<Frontmatter, "author"> },
>(items: readonly T[]): Promise<T[]> {
  return excludePartnerContent(items, await listPartnerPlSlugs());
}
