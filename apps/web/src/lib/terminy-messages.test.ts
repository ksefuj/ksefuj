import { describe, expect, it } from "vitest";
import en from "../i18n/messages/en.json";
import pl from "../i18n/messages/pl.json";
import uk from "../i18n/messages/uk.json";
import { buildEvents, DEFAULT_PROFILE } from "./tax-deadlines";
import { renderEvent, type Translate } from "./terminy-render";

function flatten(value: unknown, prefix = ""): string[] {
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, child]) =>
      flatten(child, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [prefix];
}

const namespaces = { pl: pl.content.terminy, en: en.content.terminy, uk: uk.content.terminy };

describe("terminy messages", () => {
  const plKeys = flatten(namespaces.pl).sort();

  it.each(["en", "uk"] as const)("%s has exactly the keys of pl", (locale) => {
    expect(flatten(namespaces[locale]).sort()).toEqual(plKeys);
  });

  it.each(["pl", "en", "uk"] as const)(
    "%s: every event renders with the profile templates",
    (locale) => {
      const messages = namespaces[locale] as unknown as Record<string, unknown>;
      // Minimal translator: resolves a dotted key and fills simple {name} placeholders.
      const t: Translate = (key, values = {}) => {
        const found = key
          .split(".")
          .reduce<unknown>(
            (node, part) => (node as Record<string, unknown> | undefined)?.[part],
            messages,
          );
        if (typeof found !== "string") {
          throw new Error(`Missing message: ${locale}:${key}`);
        }
        return found.replace(/\{(\w+)\}/g, (_, name: string) =>
          String(values[name] ?? `{${name}}`),
        );
      };
      const all = buildEvents({
        vat: "quarterly",
        advances: "quarterly",
        taxForm: "lumpSum",
        extras: {
          vatUe: true,
          vat9m: true,
          contributionHoliday: true,
          malyZusPlus: true,
          taxFormChange: true,
          ikze: true,
          ksefTokens: true,
        },
      }).concat(buildEvents(DEFAULT_PROFILE));
      for (const event of all) {
        const view = renderEvent(t, event, { url: "https://ksefuj.to/x" });
        expect(view.title).not.toMatch(/\{\w+\}/);
        expect(view.description).not.toMatch(/\{\w+\}/);
      }
    },
  );
});
