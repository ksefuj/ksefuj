import { getTranslations } from "next-intl/server";
import { warsawDay } from "@/lib/warsaw-day";
import { buildEvents, DEFAULT_PROFILE } from "@/lib/tax-deadlines";
import { formatDate, renderEvent, type Translate } from "@/lib/terminy-render";
import { NextDeadline, type NextDeadlineItem } from "./next-deadline";

const DAY_MS = 86_400_000;
/** The client picks the first still-upcoming one, so a few candidates cover a stale server render. */
const CANDIDATES = 4;

/**
 * Server wrapper for the "next deadline" strip: the next deadlines of the default profile of the
 * business calendar, already rendered to text. Which one is "next" depends on the visitor's clock,
 * so the client re-picks after mount.
 */
export async function NextDeadlineSection({ locale }: { locale: string }) {
  const t = (await getTranslations({
    locale,
    namespace: "content.terminy",
  })) as unknown as Translate;
  const renderedAt = new Date();
  // Start one day back: the render can be up to a day older than the visitor's "today".
  const from = warsawDay(new Date(renderedAt.getTime() - DAY_MS));

  const items: NextDeadlineItem[] = buildEvents(DEFAULT_PROFILE)
    .filter((event) => event.date >= from)
    .slice(0, CANDIDATES)
    .map((event) => ({
      id: event.id,
      date: event.date,
      type: event.type,
      title: renderEvent(t, event, { url: "" }).title,
      dateLabel: formatDate(t, event.date),
    }));

  return <NextDeadline items={items} renderedAt={renderedAt.toISOString()} />;
}
