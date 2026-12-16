import { afterEach, describe, expect, it, vi } from "vitest";
import { listContentItems, listContentItemsUnified } from "./content";

describe("content listings", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("leave drafts out even where drafts are visible", async () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("VERCEL_ENV", "preview");
    for (const locale of ["pl", "en", "uk"]) {
      for (const section of ["blog", "guides"]) {
        const items = [
          ...(await listContentItems(locale, section)),
          ...(await listContentItemsUnified(locale, section)),
        ];
        expect(items.length).toBeGreaterThan(0);
        expect(items.filter((item) => item.frontmatter.draft)).toEqual([]);
      }
    }
  });

  it("never return drafts in production, even when asked to include them", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("VERCEL_ENV", "production");
    const items = await listContentItems("pl", "blog", { includeDrafts: true });
    expect(items.filter((item) => item.frontmatter.draft)).toEqual([]);
  });
});
