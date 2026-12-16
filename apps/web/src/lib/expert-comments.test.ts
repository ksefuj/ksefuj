import { describe, expect, it } from "vitest";
import { isValidIsoDay, listCommentAuthors, parseExpertComments } from "./expert-comments";

describe("parseExpertComments", () => {
  it("reads author and date in any attribute order and quote style", () => {
    const source = [
      '<ExpertComment author="jan-wzorcowy" date="2026-12-16">Tekst.</ExpertComment>',
      "",
      "<ExpertComment date='2026-12-17' author='anna-przykladowa'>",
      "Inny tekst.",
      "</ExpertComment>",
    ].join("\n");
    expect(parseExpertComments(source)).toEqual([
      { author: "jan-wzorcowy", date: "2026-12-16" },
      { author: "anna-przykladowa", date: "2026-12-17" },
    ]);
  });

  it("reports missing or non-string attributes as undefined", () => {
    expect(parseExpertComments("<ExpertComment>x</ExpertComment>")).toEqual([
      { author: undefined, date: undefined },
    ]);
    expect(parseExpertComments('<ExpertComment author={"a"} date="2026-12-16">x')).toEqual([
      { author: undefined, date: "2026-12-16" },
    ]);
  });

  it("does not mistake other attributes for author or date", () => {
    expect(parseExpertComments('<ExpertComment data-author="x" updated="2026-01-01">')).toEqual([
      { author: undefined, date: undefined },
    ]);
  });

  it("keeps values as written, so validation sees what the component gets", () => {
    expect(parseExpertComments('<ExpertComment author=" a " date="2026-12-16 ">')).toEqual([
      { author: " a ", date: "2026-12-16 " },
    ]);
  });

  it("ignores examples in code blocks and inline code", () => {
    const source = [
      "```mdx",
      '<ExpertComment author="jan-wzorcowy" date="2026-12-16">',
      "```",
      'Tag `<ExpertComment author="x">` w tekście.',
    ].join("\n");
    expect(parseExpertComments(source)).toEqual([]);
  });

  it("does not match components with a longer name", () => {
    expect(parseExpertComments('<ExpertCommentary author="x">')).toEqual([]);
  });
});

describe("listCommentAuthors", () => {
  it("returns unique slugs", () => {
    const source =
      '<ExpertComment author="a" date="2026-12-16">x</ExpertComment>\n<ExpertComment author="a" date="2026-12-17">y</ExpertComment>\n<ExpertComment author="b" date="2026-12-17">z</ExpertComment>';
    expect(listCommentAuthors(source)).toEqual(["a", "b"]);
  });

  it("returns nothing for a source without comments", () => {
    expect(listCommentAuthors("Zwykły tekst.")).toEqual([]);
  });
});

describe("isValidIsoDay", () => {
  it("accepts real days only", () => {
    expect(isValidIsoDay("2026-12-16")).toBe(true);
    expect(isValidIsoDay("2026-02-31")).toBe(false);
    expect(isValidIsoDay("2026-2-3")).toBe(false);
    expect(isValidIsoDay("16.12.2026")).toBe(false);
  });
});
