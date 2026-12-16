type Messages = Record<string, unknown>;

/**
 * Copies only the given dotted paths (`"nav"`, `"landing.calendar"`) out of a messages object.
 * Used to ship client components just the namespaces they read through `useTranslations`.
 * Unknown paths are skipped.
 */
export function pickMessages(messages: Messages, paths: readonly string[]): Messages {
  const result: Messages = {};
  for (const path of paths) {
    const keys = path.split(".");
    let source: unknown = messages;
    for (const key of keys) {
      source = source && typeof source === "object" ? (source as Messages)[key] : undefined;
    }
    if (source === undefined) {
      continue;
    }
    let target = result;
    keys.slice(0, -1).forEach((key) => {
      const next = target[key];
      const child: Messages = next && typeof next === "object" ? (next as Messages) : {};
      target[key] = child;
      target = child;
    });
    target[keys[keys.length - 1]] = source;
  }
  return result;
}

/**
 * Namespaces read by client components that appear on (almost) every page: header, footer,
 * language picker, article chrome (translation banner, feedback, table of contents, code copy
 * button, newsletter forms) and the locale 404. Route-specific namespaces are added with
 * `ScopedMessages` around the client subtree that needs them.
 */
export const ROOT_CLIENT_NAMESPACES = [
  "nav",
  "footer",
  "forOffices.mail",
  "languagePicker",
  "translationBanner",
  "notFound",
  "articleFeedback",
  "content.layout",
  "content.mdx",
  "landing.newsletter",
] as const;
