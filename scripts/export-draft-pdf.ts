#!/usr/bin/env tsx

/**
 * Export pages (typically drafts visible only in local dev) as PDFs for author approval.
 *
 * Renders every given path from a running server, once per viewport (desktop 1280, mobile 390),
 * as one tall page per URL, and merges them into `<name>-desktop.pdf` and `<name>-mobile.pdf`.
 * Text stays selectable (real PDF output, no screenshots).
 *
 * Run: pnpm export:draft-pdf --base http://localhost:3000 --out /tmp/pdf --name my-article \
 *        /blog/some-post /autorzy/some-author
 */

/* eslint-disable no-console */
import { mkdirSync, writeFileSync } from "fs";
import { join, resolve } from "path";
import { parseArgs } from "util";

import { type Browser, chromium } from "playwright";
import { PDFDocument } from "pdf-lib";

interface ViewportConfig {
  label: string;
  width: number;
  height: number;
  mobile: boolean;
}

const VIEWPORTS: ViewportConfig[] = [
  { label: "desktop", width: 1280, height: 900, mobile: false },
  { label: "mobile", width: 390, height: 844, mobile: true },
];

// Hides cookie banners and the Next.js dev indicator, and un-sticks fixed/sticky chrome.
const CLEANUP_CSS = `
  nextjs-portal, [data-nextjs-toast], [data-nextjs-dev-tools-button], #__next-build-watcher,
  [id*="cookie" i], [class*="cookie-banner" i] { display: none !important; }
`;

// Chromium caps a PDF page at about 200 inches (14400 CSS px at 72dpi); stay below it.
const MAX_PAGE_HEIGHT_PX = 19000;

async function renderUrl(
  browser: Browser,
  url: string,
  viewport: ViewportConfig,
): Promise<{ pdf: Uint8Array; height: number }> {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: viewport.mobile ? 2 : 1,
    isMobile: viewport.mobile,
    hasTouch: viewport.mobile,
    reducedMotion: "reduce",
  });
  try {
    const page = await context.newPage();
    await page.emulateMedia({ media: "screen" });
    const response = await page.goto(url, { waitUntil: "networkidle", timeout: 120_000 });
    if (!response || response.status() >= 400) {
      throw new Error(`${url} returned HTTP ${response?.status() ?? "no response"}`);
    }
    await page.addStyleTag({ content: CLEANUP_CSS });
    await page.evaluate(async () => {
      // Scroll through the page to trigger lazy content, then return to the top.
      const step = Math.max(200, window.innerHeight / 2);
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
      await document.fonts.ready;
      // Un-stick anything fixed/sticky so it neither repeats nor overlaps content.
      for (const el of Array.from(document.querySelectorAll<HTMLElement>("body *"))) {
        const position = getComputedStyle(el).position;
        if (position === "sticky") {
          el.style.position = "static";
        } else if (position === "fixed") {
          el.style.display = "none";
        }
      }
    });
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(300);
    const height = await page.evaluate(() =>
      Math.ceil(Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)),
    );
    if (height > MAX_PAGE_HEIGHT_PX) {
      throw new Error(`${url} is ${height}px tall at ${viewport.width}px, over the PDF page limit`);
    }
    const pdf = await page.pdf({
      width: `${viewport.width}px`,
      height: `${height + 1}px`,
      printBackground: true,
      margin: { top: "0", right: "0", bottom: "0", left: "0" },
      pageRanges: "1",
    });
    return { pdf, height };
  } finally {
    await context.close();
  }
}

async function main(): Promise<void> {
  const { values, positionals } = parseArgs({
    options: {
      base: { type: "string", default: "http://localhost:3000" },
      out: { type: "string" },
      name: { type: "string" },
    },
    allowPositionals: true,
  });
  if (!values.out || !values.name || positionals.length === 0) {
    console.error(
      "Usage: pnpm export:draft-pdf --base <url> --out <dir> --name <prefix> <path> [<path> ...]",
    );
    process.exit(1);
  }
  const base = values.base!.replace(/\/$/, "");
  const outDir = resolve(values.out);
  mkdirSync(outDir, { recursive: true });
  const date = new Date().toISOString().slice(0, 10);

  const browser = await chromium.launch();
  try {
    for (const viewport of VIEWPORTS) {
      const merged = await PDFDocument.create();
      for (const path of positionals) {
        const url = `${base}${path.startsWith("/") ? path : `/${path}`}`;
        const { pdf, height } = await renderUrl(browser, url, viewport);
        const doc = await PDFDocument.load(pdf);
        const pages = await merged.copyPages(doc, doc.getPageIndices());
        pages.forEach((p) => merged.addPage(p));
        console.log(`${viewport.label}: ${path} (${height}px)`);
      }
      merged.setTitle(`${values.name} – wersja robocza do akceptacji, ${date}`);
      merged.setCreator("ksefuj.to");
      const file = join(outDir, `${values.name}-${viewport.label}.pdf`);
      writeFileSync(file, await merged.save());
      console.log(`wrote ${file} (${merged.getPageCount()} pages)`);
    }
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
