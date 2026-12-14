import { describe, expect, it } from "vitest";
import {
  actsAbove,
  applyMarkers,
  canonicalUrl,
  containsBareFileName,
  diffListing,
  type DocumentState,
  extractDocumentLinks,
  extractMarkdownHeadings,
  findMediaCitations,
  matchesEliTitle,
  normalizeHtml,
  parseEdition,
  resolveReplacement,
  stemOf,
  unifiedDiff,
} from "./sources";

function doc(url: string, sha = "a"): DocumentState {
  return {
    url,
    text: "",
    edition: parseEdition(url),
    sha256: sha,
    contentLength: 1,
    lastModified: null,
    firstSeen: "2026-01-01T00:00:00Z",
    checkedAt: "2026-01-01T00:00:00Z",
  };
}

describe("parseEdition", () => {
  it("parses DDMMYYYY dates to ISO", () => {
    expect(
      parseEdition("https://x.pl/media/a/podrecznik-ksef-20-cz-iii-dodatkowe-ksef-06112026.pdf"),
    ).toBe("2026-11-06");
    expect(parseEdition("/media/a/podrecznik_20_06082026.pdf")).toBe("2026-08-06");
  });

  it("parses versions and version plus date", () => {
    expect(parseEdition("jpk_vat-z-deklaracja-stosowanie-znacznikow_v11.pdf")).toBe("v11");
    expect(parseEdition("podrecznik-ksef-w-organizacjach-pozarzadowych-v10-19022026.pdf")).toBe(
      "v10 2026-02-19",
    );
    expect(parseEdition("spec-v1.1.pdf")).toBe("v1.1");
  });

  it("returns null without an edition token", () => {
    expect(parseEdition("https://x.pl/media/a/ksef-w-pigulce.pdf")).toBeNull();
    expect(parseEdition("grafika-upo-v012026.pdf")).toBeNull();
    expect(parseEdition("file-99999999.pdf")).toBeNull();
  });
});

describe("stemOf", () => {
  it("drops date and version tokens and keeps the extension", () => {
    expect(stemOf("/media/a/podrecznik-ksef-20-cz-iii-dodatkowe-ksef-06112026.pdf")).toBe(
      "podrecznik-ksef-20-cz-iii-dodatkowe-ksef.pdf",
    );
    expect(stemOf("podrecznik-uzytkownika-aplikacji-podatnika-ksef-20_06082026.pdf")).toBe(
      "podrecznik-uzytkownika-aplikacji-podatnika-ksef-20.pdf",
    );
    expect(stemOf("podrecznik-ksef-w-organizacjach-pozarzadowych-v10-19022026.pdf")).toBe(
      "podrecznik-ksef-w-organizacjach-pozarzadowych.pdf",
    );
  });

  it("matches two editions of the same document", () => {
    expect(stemOf("/media/x/a-b-06082026.pdf")).toBe(stemOf("/media/y/a-b-06112026.pdf"));
    expect(stemOf("/media/x/a-b-06082026.pdf")).not.toBe(stemOf("/media/x/a-c-06082026.pdf"));
    expect(stemOf("/media/x/a-b-06082026.pdf")).not.toBe(stemOf("/media/x/a-b-06082026.zip"));
  });
});

describe("normalizeHtml", () => {
  it("strips script, style, nav and tags and collapses whitespace", () => {
    const html = `<html><head><style>p{}</style><script>var a = "<p>x</p>";</script></head>
      <body><nav><a href="/">Menu</a></nav><h1>Tytu&#322;&nbsp;1</h1>
      <p>Ala   ma
      kota &amp; psa</p><ul><li>jeden</li><li>dwa</li></ul><!-- comment --></body></html>`;
    expect(normalizeHtml(html)).toBe("Tytuł 1\nAla ma kota & psa\njeden\ndwa");
  });

  it("is stable for markup-only differences", () => {
    expect(normalizeHtml('<div class="a">x</div><p>y</p>')).toBe(
      normalizeHtml('<div class="b" data-x="1">x</div>\n\n<p>y</p>'),
    );
  });
});

describe("applyMarkers", () => {
  const text = "menu\nStart\nbody 1\nbody 2\nEnd\nfooter";

  it("cuts between markers", () => {
    expect(applyMarkers(text, "Start\n", "End")).toEqual({ text: "body 1\nbody 2", warnings: [] });
  });

  it("warns and keeps the text when a marker is missing", () => {
    const result = applyMarkers(text, "Nope", "End");
    expect(result.text).toBe("menu\nStart\nbody 1\nbody 2");
    expect(result.warnings).toHaveLength(1);
  });
});

describe("extractDocumentLinks", () => {
  it("resolves relative URLs, filters by extension and dedupes", () => {
    const html = `
      <a href="/media/a/one.pdf"><span>Pierwszy</span></a>
      <a href="https://ksef.podatki.gov.pl/media/b/two.XSD?x=1#y">Drugi</a>
      <a href="/media/a/one.pdf">again</a>
      <a href="/strona">page</a>
      <a href="/media/c/three.zip"></a>`;
    expect(extractDocumentLinks(html, "https://ksef.podatki.gov.pl/pliki/")).toEqual([
      { url: "https://ksef.podatki.gov.pl/media/a/one.pdf", text: "Pierwszy" },
      { url: "https://ksef.podatki.gov.pl/media/b/two.XSD?x=1", text: "Drugi" },
      { url: "https://ksef.podatki.gov.pl/media/c/three.zip", text: "" },
    ]);
  });
});

describe("diffListing", () => {
  const record = (...docs: DocumentState[]) => Object.fromEntries(docs.map((d) => [d.url, d]));

  it("pairs a vanished document with a new edition of the same stem", () => {
    const oldDoc = doc("https://h/media/aaa/podrecznik-cz-iii-06082026.pdf");
    const newDoc = doc("https://h/media/bbb/podrecznik-cz-iii-06112026.pdf");
    const diff = diffListing(record(oldDoc), record(newDoc));
    expect(diff.replaced).toEqual([{ old: oldDoc, new: newDoc }]);
    expect(diff.added).toEqual([]);
    expect(diff.removed).toEqual([]);
  });

  it("reports added, removed and changed documents", () => {
    const keep = doc("https://h/media/1/keep.pdf", "a");
    const keepChanged = doc("https://h/media/1/keep.pdf", "b");
    const gone = doc("https://h/media/2/gone.pdf");
    const fresh = doc("https://h/media/3/fresh.pdf");
    const diff = diffListing(record(keep, gone), record(keepChanged, fresh));
    expect(diff.added).toEqual([fresh]);
    expect(diff.removed).toEqual([gone]);
    expect(diff.changed).toEqual([{ old: keep, new: keepChanged }]);
    expect(diff.replaced).toEqual([]);
  });

  it("reports nothing when identical", () => {
    const a = doc("https://h/media/1/a.pdf");
    expect(diffListing(record(a), record(a))).toEqual({
      added: [],
      replaced: [],
      removed: [],
      changed: [],
    });
  });
});

describe("unifiedDiff", () => {
  it("returns an empty string for equal text", () => {
    expect(unifiedDiff("a\nb", "a\nb")).toBe("");
  });

  it("shows changed lines with context", () => {
    const oldText = "1\n2\n3\n4\n5\n6\n7\n8";
    const newText = "1\n2\n3\nFOUR\n5\n6\n7\n8";
    expect(unifiedDiff(oldText, newText, { context: 1 })).toBe(
      ["@@ -3,3 +3,3 @@", " 3", "-4", "+FOUR", " 5"].join("\n"),
    );
  });

  it("truncates long diffs", () => {
    const newText = Array.from({ length: 100 }, (_, i) => `new ${i}`).join("\n");
    const diff = unifiedDiff("old", newText, { maxLines: 10 });
    expect(diff.split("\n")).toHaveLength(11);
    expect(diff).toContain("truncated");
  });
});

describe("citations", () => {
  it("finds media URLs with line numbers and trims trailing punctuation", () => {
    const content = [
      "see (https://ksef.podatki.gov.pl/media/abc123/file-06082026.pdf).",
      "no link here",
      "[x](https://ksef.podatki.gov.pl/media/zzz/other.pdf), and https://ksef.podatki.gov.pl/media/q/a.pdf.",
    ].join("\n");
    expect(findMediaCitations(content)).toEqual([
      { url: "https://ksef.podatki.gov.pl/media/abc123/file-06082026.pdf", line: 1 },
      { url: "https://ksef.podatki.gov.pl/media/zzz/other.pdf", line: 3 },
      { url: "https://ksef.podatki.gov.pl/media/q/a.pdf", line: 3 },
    ]);
  });

  it("canonicalizes query, fragment and host case", () => {
    expect(canonicalUrl("https://KSEF.podatki.gov.pl/media/a/b.pdf?x=1#f")).toBe(
      "https://ksef.podatki.gov.pl/media/a/b.pdf",
    );
  });
});

describe("GitHub and ELI helpers", () => {
  it("extracts the first ## heading and version heading", () => {
    const md = "# Title\n\n## Zmiany w API 2.0\n### Wersja 2.11.0\ntext\n### Wersja 2.10.1\n";
    expect(extractMarkdownHeadings(md)).toEqual({
      heading: "Zmiany w API 2.0",
      version: "Wersja 2.11.0",
    });
    expect(extractMarkdownHeadings("plain")).toEqual({ heading: null, version: null });
  });

  it("filters new acts by position and title", () => {
    const acts = [
      { pos: 1, year: 2026, title: "a" },
      { pos: 5, year: 2026, title: "b" },
      { pos: 3, year: 2026, title: "c" },
    ];
    expect(actsAbove(acts, 2).map((a) => a.pos)).toEqual([3, 5]);
    expect(matchesEliTitle("Ustawa o zmianie ustawy o podatku od towarów i usług")).toBe(true);
    expect(matchesEliTitle("Rozporządzenie w sprawie ksef")).toBe(true);
    expect(matchesEliTitle("Ustawa o ochronie zabytków")).toBe(false);
  });
});

describe("containsBareFileName", () => {
  const name = "podrecznik-cz-iii-06082026.pdf";

  it("matches a bare mention", () => {
    expect(containsBareFileName(`Zob. plik ${name}, s. 4`, name)).toBe(true);
  });

  it("ignores the name inside any URL", () => {
    expect(containsBareFileName(`[x](https://h/media/a/${name}) i dalej`, name)).toBe(false);
    expect(containsBareFileName(`see https://h/media/a/${name}.`, name)).toBe(false);
  });
});

describe("resolveReplacement", () => {
  const listed = new Map([["https://h/media/c/doc-03.pdf", "C"]]);

  it("follows a multi-hop chain", () => {
    const retired = new Map([
      ["https://h/media/a/doc-01.pdf", { replacedBy: "https://h/media/b/doc-02.pdf" }],
      ["https://h/media/b/doc-02.pdf", { replacedBy: "https://h/media/c/doc-03.pdf" }],
    ]);
    expect(resolveReplacement("https://h/media/a/doc-01.pdf", retired, listed)).toBe("C");
  });

  it("survives cycles and falls back to the stem match", () => {
    const retired = new Map([
      ["https://h/media/a/doc-01012026.pdf", { replacedBy: "https://h/media/b/doc-02012026.pdf" }],
      ["https://h/media/b/doc-02012026.pdf", { replacedBy: "https://h/media/a/doc-01012026.pdf" }],
    ]);
    const stemListed = new Map([["https://h/media/z/doc-03032026.pdf", "Z"]]);
    expect(resolveReplacement("https://h/media/a/doc-01012026.pdf", retired, stemListed)).toBe("Z");
    expect(resolveReplacement("https://h/media/a/other.pdf", new Map(), stemListed)).toBeNull();
  });
});
