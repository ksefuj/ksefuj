import { holidayOn } from "@/lib/polish-holidays";
import { formatDate, type Translate } from "@/lib/terminy-render";
import type { EventView } from "./types";

/** "poniedziałek, 22 lutego, dziś, 2 terminy: ZUS i zaliczka za styczeń; JPK_V7M i VAT za styczeń" */
export function dayAriaLabel(
  t: Translate,
  isoDay: string,
  events: readonly EventView[],
  today: string | null,
): string {
  const parts = [formatDate(t, isoDay)];
  const holiday = holidayOn(isoDay);
  if (holiday) {
    parts.push(t(`holidays.${holiday}`));
  }
  if (isoDay === today) {
    parts.push(t("calendar.todayMark"));
  }
  parts.push(
    events.length === 0
      ? t("calendar.noEvents")
      : `${t("list.monthCount", { count: events.length })}: ${events
          .map(({ view }) => view.title)
          .join("; ")}`,
  );
  return parts.join(", ");
}
