import type { ContentItem } from "./content";

const SITE_URL = "https://ksefuj.to";

function escapeXml(text: string): string {
  // Strip XML-illegal control characters (U+0000–U+001F except tab, LF, CR)
  // eslint-disable-next-line no-control-regex
  const sanitized = text.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, "");
  // Ampersand must be replaced first to avoid double-escaping
  return sanitized
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toRfc822(dateStr: string): string {
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) {
    throw new Error(`Invalid date string in blog frontmatter: "${dateStr}"`);
  }
  return date.toUTCString();
}

export interface RssFeedOptions {
  title?: string;
  description?: string;
  /** Site-relative or absolute page the feed belongs to. Defaults to the blog. */
  link?: string;
  /** Absolute URL of the feed itself; adds an Atom `rel="self"` link when given. */
  selfUrl?: string;
}

export function buildRssFeed(posts: ContentItem[], options: RssFeedOptions = {}): string {
  const {
    title: channelTitle = "ksefuj.to — blog",
    description:
      channelDescription = "Aktualności i poradniki o KSeF — Krajowym Systemie e-Faktur.",
    link: channelLink = `${SITE_URL}/blog`,
    selfUrl,
  } = options;
  const items = posts
    .map((post) => {
      const { title, description, date, slug } = post.frontmatter;
      const link = `${SITE_URL}/blog/${encodeURIComponent(slug)}`;
      return `    <item>
      <title>${escapeXml(title)}</title>
      <link>${link}</link>
      <description>${escapeXml(description)}</description>
      <pubDate>${toRfc822(date)}</pubDate>
      <guid isPermaLink="true">${link}</guid>
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"${selfUrl ? ' xmlns:atom="http://www.w3.org/2005/Atom"' : ""}>
  <channel>
    <title>${escapeXml(channelTitle)}</title>
    <link>${escapeXml(channelLink)}</link>
    <description>${escapeXml(channelDescription)}</description>
    <language>pl</language>${selfUrl ? `\n    <atom:link href="${escapeXml(selfUrl)}" rel="self" type="application/rss+xml" />` : ""}
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>`;
}
