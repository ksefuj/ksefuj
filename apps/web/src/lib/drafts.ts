/**
 * Whether draft content (posts, authors, offices with `draft: true`) is visible.
 *
 * Only local development and Vercel preview deployments show drafts, which lets an author approve
 * a post on a preview URL. Production never does, whatever else is set; everything else (tests,
 * `next build` without Vercel, self-hosting) hides drafts too.
 */
export function draftsVisible(env: Record<string, string | undefined> = process.env): boolean {
  if (env.VERCEL_ENV === "production") {
    return false;
  }
  return env.NODE_ENV === "development" || env.VERCEL_ENV === "preview";
}

/** Whether an item with this `draft` flag should be treated as nonexistent right now. */
export function isHiddenDraft(draft: unknown, env?: Record<string, string | undefined>): boolean {
  return draft === true && !draftsVisible(env);
}
