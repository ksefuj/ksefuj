import { describe, expect, it } from "vitest";
import { buildCalendar, escapeText, foldLine, icsDate, icsTimestamp, nextDay } from "./ics";

const octets = (s: string) => new TextEncoder().encode(s).length;

describe("escapeText", () => {
  it("escapes backslash, semicolon, comma and newlines", () => {
    expect(escapeText("a\\b;c,d\ne\r\nf")).toBe("a\\\\b\u005c;c\\,d\\ne\\nf");
  });
});

describe("foldLine", () => {
  it("leaves short lines alone", () => {
    expect(foldLine("SUMMARY:short")).toBe("SUMMARY:short");
  });

  it("folds at 75 octets with a leading space on continuations", () => {
    const folded = foldLine(`DESCRIPTION:${"a".repeat(200)}`);
    const lines = folded.split("\r\n");
    expect(lines.length).toBeGreaterThan(1);
    expect(lines.every((line) => octets(line) <= 75)).toBe(true);
    expect(lines.slice(1).every((line) => line.startsWith(" "))).toBe(true);
    expect(lines.map((l, i) => (i === 0 ? l : l.slice(1))).join("")).toBe(
      `DESCRIPTION:${"a".repeat(200)}`,
    );
  });

  it("never splits multi-byte characters", () => {
    const text = `SUMMARY:${"zażółć gęślą jaźń Зберіг ".repeat(10)}`;
    const folded = foldLine(text);
    const lines = folded.split("\r\n");
    expect(lines.every((line) => octets(line) <= 75)).toBe(true);
    expect(lines.map((l, i) => (i === 0 ? l : l.slice(1))).join("")).toBe(text);
    expect(folded).not.toContain("�");
  });
});

describe("dates", () => {
  it("computes the next day across month and year ends", () => {
    expect(nextDay("2027-02-28")).toBe("2027-03-01");
    expect(nextDay("2027-12-31")).toBe("2028-01-01");
    expect(nextDay("2028-02-28")).toBe("2028-02-29");
  });

  it("formats ICS dates", () => {
    expect(icsDate("2027-01-20")).toBe("20270120");
    expect(icsTimestamp("2026-12-19T12:00:00Z")).toBe("20261219T120000Z");
  });
});

describe("buildCalendar", () => {
  const calendar = {
    name: "Terminy; JDG, 2027",
    description: "Opis",
    prodId: "-//ksefuj.to//Terminy 2027//PL",
    timezone: "Europe/Warsaw",
    dtstamp: "2026-12-19T12:00:00Z",
    events: [
      {
        uid: "2027-12-31-ikze@ksefuj.to",
        date: "2027-12-31",
        summary: "IKZE: ostatni dzień",
        description: "Pierwsza linia\n\nDruga; z przecinkiem, i ukośnikiem \\",
        url: "https://ksefuj.to/blog/kalendarz-jdg-2027",
        alarm: true,
      },
      {
        uid: "2027-01-20-zus-advance@ksefuj.to",
        date: "2027-01-20",
        summary: "ZUS",
        description: "x",
        url: "https://ksefuj.to/blog/kalendarz-jdg-2027",
      },
    ],
  };
  const output = buildCalendar(calendar);
  const lines = output.split("\r\n");

  it("uses CRLF everywhere and ends with a line break", () => {
    expect(output.endsWith("END:VCALENDAR\r\n")).toBe(true);
    expect(output.replace(/\r\n/g, "")).not.toMatch(/[\r\n]/);
  });

  it("writes the calendar header", () => {
    expect(lines.slice(0, 5)).toEqual([
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//ksefuj.to//Terminy 2027//PL",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
    ]);
    expect(lines).toContain("X-WR-CALNAME:Terminy\u005c; JDG\\, 2027");
    expect(lines).toContain("X-WR-TIMEZONE:Europe/Warsaw");
    expect(lines).toContain("REFRESH-INTERVAL;VALUE=DURATION:P1D");
    expect(lines).toContain("X-PUBLISHED-TTL:P1D");
  });

  it("writes all-day events whose DTEND is the next day", () => {
    expect(lines).toContain("DTSTART;VALUE=DATE:20271231");
    expect(lines).toContain("DTEND;VALUE=DATE:20280101");
    expect(lines).toContain("DTSTART;VALUE=DATE:20270120");
    expect(lines).toContain("DTEND;VALUE=DATE:20270121");
    expect(lines).toContain("TRANSP:TRANSPARENT");
  });

  it("keeps the UID stable and the DTSTAMP fixed", () => {
    expect(lines).toContain("UID:2027-12-31-ikze@ksefuj.to");
    expect(lines.filter((l) => l === "DTSTAMP:20261219T120000Z")).toHaveLength(2);
    expect(buildCalendar(calendar)).toBe(output);
  });

  it("escapes and folds long descriptions, and adds the alarm only when asked", () => {
    expect(output).toContain("Pierwsza linia\\n\\nDruga\u005c; z przecinkiem\\, i uko");
    expect(lines.every((line) => octets(line) <= 75)).toBe(true);
    expect(output.match(/BEGIN:VALARM/g)).toHaveLength(1);
    expect(lines).toContain("TRIGGER:-PT15H");
    expect(output.match(/BEGIN:VEVENT/g)).toHaveLength(2);
    expect(output.match(/END:VEVENT/g)).toHaveLength(2);
  });
});
