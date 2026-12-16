import { describe, expect, it } from "vitest";
import { CONTENT_TOPICS, isContentTopic } from "./topics";
import { TOPIC_THEME } from "./topic-theme";
import { parseListingFiltersFromParams } from "./listing-filters";

describe("content topics", () => {
  it("includes the non-KSeF topics", () => {
    expect(CONTENT_TOPICS).toEqual(expect.arrayContaining(["taxes", "zus", "formalities"]));
    expect(isContentTopic("taxes")).toBe(true);
    expect(isContentTopic("nope")).toBe(false);
  });

  it("has a theme for every topic", () => {
    for (const topic of CONTENT_TOPICS) {
      expect(TOPIC_THEME[topic].accent).toMatch(/^#[0-9a-f]{6}$/);
    }
  });

  it("accepts the new topics as a listing filter", () => {
    expect(parseListingFiltersFromParams(new URLSearchParams("topic=formalities")).topic).toBe(
      "formalities",
    );
  });
});
