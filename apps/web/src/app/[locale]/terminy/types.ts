import type { DeadlineEvent } from "@/lib/tax-deadlines";
import type { RenderedEvent, Translate } from "@/lib/terminy-render";

export interface EventView {
  event: DeadlineEvent;
  view: RenderedEvent;
}

export type ViewMode = "month" | "year";

/** Everything the day cells need, derived once per profile. */
export interface DayContext {
  t: Translate;
  today: string | null;
  eventsByDay: ReadonlyMap<string, EventView[]>;
}
