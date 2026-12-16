import { describe, expect, it } from "vitest";
import { draftsVisible, isHiddenDraft } from "./drafts";

describe("draftsVisible", () => {
  it("shows drafts in local development", () => {
    expect(draftsVisible({ NODE_ENV: "development" })).toBe(true);
  });

  it("shows drafts on Vercel preview deployments", () => {
    expect(draftsVisible({ NODE_ENV: "production", VERCEL_ENV: "preview" })).toBe(true);
  });

  it("never shows drafts on Vercel production", () => {
    expect(draftsVisible({ NODE_ENV: "production", VERCEL_ENV: "production" })).toBe(false);
    expect(draftsVisible({ NODE_ENV: "development", VERCEL_ENV: "production" })).toBe(false);
  });

  it("hides drafts everywhere else", () => {
    expect(draftsVisible({})).toBe(false);
    expect(draftsVisible({ NODE_ENV: "production" })).toBe(false);
    expect(draftsVisible({ NODE_ENV: "test" })).toBe(false);
    expect(draftsVisible({ NODE_ENV: "production", VERCEL_ENV: "development" })).toBe(false);
  });
});

describe("isHiddenDraft", () => {
  it("hides only items flagged as drafts, and only when drafts are not visible", () => {
    expect(isHiddenDraft(true, { NODE_ENV: "production" })).toBe(true);
    expect(isHiddenDraft(true, { NODE_ENV: "development" })).toBe(false);
    expect(isHiddenDraft(false, { NODE_ENV: "production" })).toBe(false);
    expect(isHiddenDraft(undefined, { NODE_ENV: "production" })).toBe(false);
  });
});
