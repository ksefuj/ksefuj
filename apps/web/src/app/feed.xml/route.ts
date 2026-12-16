import { listContentItems } from "@/lib/content";
import { buildRssFeed } from "@/lib/rss";

export const dynamic = "force-static";

export async function GET() {
  // Drafts (visible on previews only) stay out of the feed.
  const posts = (await listContentItems("pl", "blog")).filter((post) => !post.frontmatter.draft);
  const xml = buildRssFeed(posts);
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
