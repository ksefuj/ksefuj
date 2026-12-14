"use client";

import { type ReactNode, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { type FilterChip, FilterChips } from "@/components/filter-chips";
import { ListingRow } from "@/components/listing-row";
import type { ListingRowData } from "@/lib/listing-row-data";
import type { ContentTopic } from "@/lib/topics";
import {
  buildListingHref,
  filterListingItems,
  type ListingFilters,
  parseListingFiltersFromParams,
} from "@/lib/listing-filters";

export interface BlogListingItem {
  /** Unique across posts and guides (prefix with the section). */
  key: string;
  topic?: ContentTopic;
  translated: boolean;
  /** Pre-rendered lead row (larger title). Only the first item of the first page has one. */
  lead?: ReactNode;
  /** Pre-rendered list row. Every item but the lead one has it. */
  card?: ReactNode;
}

export interface BlogListingProps {
  locale: string;
  basePath: string;
  /** The current page of posts and guides, merged and sorted by date (newest first). */
  items: BlogListingItem[];
  /** Topics present across ALL pages, so chips cover the whole index, not just this page. */
  topics: { all: ContentTopic[]; translated: ContentTopic[] };
  /** Static JSON with every row, fetched only when a filter is applied. */
  rowsUrl: string;
  /** Prev/next links, shown while no filter is applied. */
  pagination?: ReactNode;
  labels: {
    allTopics: string;
    topics: Record<ContentTopic, string>;
    topicFilter: string;
    languageFilter: string;
    languageAll: string;
    languageTranslatedOnly: string;
    empty: string;
  };
}

const NO_FILTERS: ListingFilters = { translatedOnly: false };

const rowsCache = new Map<string, Promise<ListingRowData[]>>();

function loadRows(url: string): Promise<ListingRowData[]> {
  let rows = rowsCache.get(url);
  if (!rows) {
    rows = fetch(url).then((response) => {
      if (!response.ok) {
        throw new Error(`Listing rows request failed: ${response.status}`);
      }
      return response.json() as Promise<ListingRowData[]>;
    });
    rows.catch(() => rowsCache.delete(url));
    rowsCache.set(url, rows);
  }
  return rows;
}

/**
 * Blog listing body. The page itself is static and carries one page of rows. Without a filter
 * (and in the static HTML crawlers see) that page is shown with its prev/next links. A topic or
 * language filter applies to the whole index: its rows load from a static JSON file on demand.
 */
export function BlogListingView({
  filters,
  rows,
  locale,
  basePath,
  items,
  topics,
  pagination,
  labels,
}: Omit<BlogListingProps, "rowsUrl"> & { filters: ListingFilters; rows?: ListingRowData[] }) {
  const { topic: activeTopic, translatedOnly } = filters;
  const filtered = Boolean(activeTopic || translatedOnly);

  // Filtered: every matching row of the index (this page's rows until they load). Unfiltered:
  // this page, its first item as the lead on page one.
  const visibleRows = filtered && rows ? filterListingItems(rows, filters) : undefined;
  const visibleItems = visibleRows ? [] : filterListingItems(items, filters);
  const hasVisible = visibleRows ? visibleRows.length > 0 : visibleItems.length > 0;

  const topicChips: FilterChip[] = [
    {
      key: "all",
      label: labels.allTopics,
      href: buildListingHref(basePath, { translatedOnly }),
      active: !activeTopic,
      event: "topic_filter_selected",
      eventProps: { locale, section: "blog", topic: "all" },
    },
    ...(translatedOnly ? topics.translated : topics.all).map((topic) => ({
      key: topic,
      label: labels.topics[topic],
      href: buildListingHref(basePath, { topic, translatedOnly }),
      active: activeTopic === topic,
      event: "topic_filter_selected",
      eventProps: { locale, section: "blog", topic },
    })),
  ];

  const languageChips: FilterChip[] = [
    {
      key: "all",
      label: labels.languageAll,
      href: buildListingHref(basePath, { topic: activeTopic }),
      active: !translatedOnly,
    },
    {
      key: "translated",
      label: labels.languageTranslatedOnly,
      href: buildListingHref(basePath, { topic: activeTopic, translatedOnly: true }),
      active: translatedOnly,
    },
  ];

  return (
    <>
      <div className="space-y-3">
        <FilterChips chips={topicChips} label={labels.topicFilter} />
        {locale !== "pl" && <FilterChips chips={languageChips} label={labels.languageFilter} />}
      </div>

      {!hasVisible ? (
        <p className="text-slate-500">{labels.empty}</p>
      ) : (
        <>
          <ul className="divide-y divide-slate-200 border-y border-slate-200">
            {visibleRows
              ? visibleRows.map((row) => (
                  <li key={row.key}>
                    <ListingRow row={row} />
                  </li>
                ))
              : visibleItems.map((item) => <li key={item.key}>{item.card ?? item.lead}</li>)}
          </ul>
        </>
      )}
      {/* Without the full row list (still loading or the fetch failed), the filter only
          covers this page, so keep pagination to leave older matches reachable. */}
      {(!filtered || !visibleRows) && pagination}
    </>
  );
}

/** Reads `?topic=` / `?filter=` on the client. Must sit inside a `<Suspense>` boundary. */
export function BlogListing({ rowsUrl, ...props }: BlogListingProps) {
  const filters = parseListingFiltersFromParams(useSearchParams());
  const filtered = Boolean(filters.topic || filters.translatedOnly);
  const [rows, setRows] = useState<ListingRowData[]>();

  useEffect(() => {
    if (!filtered) {
      return;
    }
    let cancelled = false;
    loadRows(rowsUrl).then(
      (loaded) => !cancelled && setRows(loaded),
      () => undefined,
    );
    return () => {
      cancelled = true;
    };
  }, [filtered, rowsUrl]);

  return <BlogListingView {...props} filters={filters} rows={rows} />;
}

/** Suspense fallback: the full, unfiltered list (what static HTML and no-JS clients get). */
export function BlogListingFallback(props: Omit<BlogListingProps, "rowsUrl">) {
  return <BlogListingView {...props} filters={NO_FILTERS} />;
}
