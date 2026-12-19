/** Minimal RFC 5545 writer for all-day events. Pure functions, no I/O. */

export interface IcsEvent {
  /** Globally unique and stable, e.g. `2027-02-22-zus-advance@ksefuj.to`. */
  uid: string;
  /** `YYYY-MM-DD`. */
  date: string;
  summary: string;
  description: string;
  url: string;
  /** Show a reminder at 09:00 on the day before. */
  alarm?: boolean;
}

export interface IcsCalendar {
  name: string;
  description?: string;
  prodId: string;
  timezone: string;
  /** `YYYY-MM-DDTHH:MM:SSZ`, written as DTSTAMP on every event. */
  dtstamp: string;
  events: readonly IcsEvent[];
}

const CRLF = "\r\n";
const encoder = new TextEncoder();

/** Escapes TEXT values: backslash, semicolon, comma and newlines. */
export function escapeText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r\n|\r|\n/g, "\\n");
}

/** Folds a content line at 75 octets (UTF-8), never splitting a character. */
export function foldLine(line: string): string {
  const parts: string[] = [];
  let current = "";
  let size = 0;
  let limit = 75;
  for (const char of line) {
    const bytes = encoder.encode(char).length;
    if (size + bytes > limit) {
      parts.push(current);
      // Continuation lines start with one space, which counts toward the 75 octets.
      current = " ";
      size = 1;
      limit = 75;
    }
    current += char;
    size += bytes;
  }
  parts.push(current);
  return parts.join(CRLF);
}

/** `2027-02-28` -> `2027-03-01`. */
export function nextDay(isoDay: string): string {
  const [y, m, d] = isoDay.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + 1)).toISOString().slice(0, 10);
}

/** `2027-02-28` -> `20270228`. */
export function icsDate(isoDay: string): string {
  return isoDay.replace(/-/g, "");
}

/** `2026-12-19T12:00:00Z` -> `20261219T120000Z`. */
export function icsTimestamp(iso: string): string {
  return iso.replace(/[-:]/g, "");
}

export function buildCalendar(calendar: IcsCalendar): string {
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `PRODID:${calendar.prodId}`,
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escapeText(calendar.name)}`,
  ];
  if (calendar.description) {
    lines.push(`X-WR-CALDESC:${escapeText(calendar.description)}`);
  }
  lines.push(
    `X-WR-TIMEZONE:${calendar.timezone}`,
    "REFRESH-INTERVAL;VALUE=DURATION:P1D",
    "X-PUBLISHED-TTL:P1D",
  );
  const stamp = icsTimestamp(calendar.dtstamp);
  for (const event of calendar.events) {
    lines.push(
      "BEGIN:VEVENT",
      `UID:${event.uid}`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${icsDate(event.date)}`,
      `DTEND;VALUE=DATE:${icsDate(nextDay(event.date))}`,
      `SUMMARY:${escapeText(event.summary)}`,
      `DESCRIPTION:${escapeText(event.description)}`,
      `URL:${event.url}`,
      "TRANSP:TRANSPARENT",
    );
    if (event.alarm) {
      lines.push(
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        `DESCRIPTION:${escapeText(event.summary)}`,
        "TRIGGER:-PT15H",
        "END:VALARM",
      );
    }
    lines.push("END:VEVENT");
  }
  lines.push("END:VCALENDAR");
  return lines.map(foldLine).join(CRLF) + CRLF;
}
