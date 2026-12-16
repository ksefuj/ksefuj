import { describe, expect, it } from "vitest";
import type { ContentItemWithLocale } from "./content";
import { buildFeedPath, COLUMN_MIN_POSTS, isColumnActive, pickMoreFromColumn } from "./columns";

const column = { name: { pl: "Kolumna" }, tagline: { pl: "Opis" } };

function post(plSlug: string, draft = false): ContentItemWithLocale {
  return {
    frontmatter: { slug: plSlug, draft: draft || undefined },
    content: "",
    readingTime: 1,
    contentLocale: "pl",
    plSlug,
  } as ContentItemWithLocale;
}

describe("isColumnActive", () => {
  it("needs a configured column and at least the minimum of visible posts", () => {
    expect(COLUMN_MIN_POSTS).toBe(3);
    expect(isColumnActive(column, 2)).toBe(false);
    expect(isColumnActive(column, 3)).toBe(true);
    expect(isColumnActive(column, 10)).toBe(true);
    expect(isColumnActive(undefined, 10)).toBe(false);
  });
});

describe("pickMoreFromColumn", () => {
  const posts = [post("a"), post("b", true), post("c"), post("d"), post("e")];

  it("never returns the current post and stops at three", () => {
    const picked = pickMoreFromColumn(posts, { plSlug: "a", draft: true });
    expect(picked.map((p) => p.plSlug)).toEqual(["b", "c", "d"]);
  });

  it("leaves drafts out unless the current post is a draft", () => {
    const picked = pickMoreFromColumn(posts, { plSlug: "a", draft: false });
    expect(picked.map((p) => p.plSlug)).toEqual(["c", "d", "e"]);
  });
});

describe("buildFeedPath", () => {
  it("is static and Polish", () => {
    expect(buildFeedPath("office", "x")).toBe("/biura/x/feed.xml");
    expect(buildFeedPath("author", "y")).toBe("/autorzy/y/feed.xml");
  });
});
