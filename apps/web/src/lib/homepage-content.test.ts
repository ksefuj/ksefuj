import { describe, expect, it } from "vitest";
import { excludePartnerContent, isPartnerContent } from "./homepage-content";

const own = { plSlug: "own", frontmatter: {} };
const partner = { plSlug: "partner", frontmatter: { author: "anna-przykladowa" } };
const translatedPartner = { plSlug: "partner", frontmatter: {} };

describe("homepage rule: no partner content", () => {
  it("excludes any post that names an author", () => {
    expect(isPartnerContent(partner)).toBe(true);
    expect(isPartnerContent(own)).toBe(false);
  });

  it("excludes translations through the Polish source's slug", () => {
    expect(isPartnerContent(translatedPartner)).toBe(false);
    expect(isPartnerContent(translatedPartner, new Set(["partner"]))).toBe(true);
  });

  it("keeps the rest of the list in order", () => {
    const list = [own, partner, translatedPartner, { plSlug: "z", frontmatter: {} }];
    expect(excludePartnerContent(list, new Set(["partner"])).map((i) => i.plSlug)).toEqual([
      "own",
      "z",
    ]);
  });
});
