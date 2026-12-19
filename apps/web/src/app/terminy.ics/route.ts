import { getTranslations } from "next-intl/server";
import { buildCalendar } from "@/lib/ics";
import {
  buildEvents,
  DEADLINES_DATA_VERSION,
  DEADLINES_POST_SLUG,
  parseProfile,
} from "@/lib/tax-deadlines";
import { renderEvent, type Translate } from "@/lib/terminy-render";

const BASE_URL = "https://ksefuj.to";
const LOCALES = ["pl", "en", "uk"] as const;

/**
 * Calendar feed for /terminy: the chosen profile and language come from the query string
 * (`?vat=m&adv=m&form=skala&x=ue,ikze&lang=pl`). Nothing personal is involved, the output is a
 * pure function of the query and the data version, so it is cached at the edge.
 */
export async function GET(request: Request): Promise<Response> {
  const { searchParams } = new URL(request.url);
  const langParam = searchParams.get("lang") ?? "pl";
  const locale = (LOCALES as readonly string[]).includes(langParam) ? langParam : "pl";

  const t = (await getTranslations({
    locale,
    namespace: "content.terminy",
  })) as unknown as Translate;

  const postUrl = `${BASE_URL}/blog/${DEADLINES_POST_SLUG}`;
  const events = buildEvents(parseProfile(searchParams)).map((event) => {
    const rendered = renderEvent(t, event, { url: postUrl });
    const body = [rendered.description, rendered.shiftNote].filter(Boolean).join(" ");
    return {
      uid: `${event.id}@ksefuj.to`,
      date: event.date,
      summary: rendered.title,
      description: `${body}\n\n${t("events.readMore", { url: postUrl })}`,
      url: postUrl,
      alarm: true,
    };
  });

  const body = buildCalendar({
    name: t("export.calendarName"),
    description: t("export.calendarDescription", { url: postUrl }),
    prodId: "-//ksefuj.to//Terminy 2027//PL",
    timezone: "Europe/Warsaw",
    dtstamp: DEADLINES_DATA_VERSION,
    events,
  });

  const headers: Record<string, string> = {
    "Content-Type": "text/calendar; charset=utf-8",
    "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
  };
  if (searchParams.get("download") === "1") {
    headers["Content-Disposition"] = 'attachment; filename="terminy-2027.ics"';
  }
  return new Response(body, { headers });
}
