import { notFound } from "next/navigation";
import { getAuthor, listAuthors } from "@/lib/authors";
import { buildFeedPath, listFeedPosts } from "@/lib/columns";
import { buildRssFeed } from "@/lib/rss";

export const dynamic = "force-static";
export const dynamicParams = false;

interface Props {
  params: Promise<{ slug: string }>;
}

/** Authors with at least one visible article. */
export async function generateStaticParams() {
  const authors = await listAuthors();
  const withPosts = await Promise.all(
    authors.map(async (author) =>
      (await listFeedPosts("author", author.slug)).length > 0 ? author : null,
    ),
  );
  return withPosts.flatMap((author) => (author ? [{ slug: author.slug }] : []));
}

export async function GET(_request: Request, { params }: Props) {
  const { slug } = await params;
  const author = await getAuthor(slug);
  const posts = author ? await listFeedPosts("author", slug) : [];
  if (!author || posts.length === 0) {
    notFound();
  }
  // An author with an office is part of the office's column; the feed is still theirs.
  const name = !author.office && author.column ? author.column.name.pl : author.name;
  const xml = buildRssFeed(posts, {
    title: `${name} — ksefuj.to`,
    description:
      !author.office && author.column ? author.column.tagline.pl : author.bio.pl.split(/\n{2,}/)[0],
    link: `https://ksefuj.to/autorzy/${slug}`,
    selfUrl: `https://ksefuj.to${buildFeedPath("author", slug)}`,
  });
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
