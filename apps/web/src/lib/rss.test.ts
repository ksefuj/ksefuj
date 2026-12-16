import { describe, expect, it } from "vitest";
import type { ContentItem } from "./content";
import { buildRssFeed } from "./rss";

const post = {
  frontmatter: { title: "A & B", description: "Opis", date: "2026-12-01", slug: "a-b" },
  content: "",
  readingTime: 1,
} as ContentItem;

describe("buildRssFeed", () => {
  it("keeps the site feed channel by default", () => {
    const xml = buildRssFeed([post]);
    expect(xml).toContain("<title>ksefuj.to — blog</title>");
    expect(xml).toContain("<link>https://ksefuj.to/blog</link>");
    expect(xml).toContain('<rss version="2.0">');
    expect(xml).not.toContain("atom:link");
    expect(xml).toContain("<title>A &amp; B</title>");
  });

  it("takes channel options and adds a self link", () => {
    const xml = buildRssFeed([post], {
      title: "Kolumna",
      description: "Opis kolumny",
      link: "https://ksefuj.to/biura/x",
      selfUrl: "https://ksefuj.to/biura/x/feed.xml",
    });
    expect(xml).toContain("<title>Kolumna</title>");
    expect(xml).toContain("<link>https://ksefuj.to/biura/x</link>");
    expect(xml).toContain('xmlns:atom="http://www.w3.org/2005/Atom"');
    expect(xml).toContain('<atom:link href="https://ksefuj.to/biura/x/feed.xml" rel="self"');
  });
});
