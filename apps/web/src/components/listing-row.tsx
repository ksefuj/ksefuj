import { TopicLabel } from "@/components/topic-label";
import { TrackedLink } from "@/components/tracked-link";
import type { ListingRowData } from "@/lib/listing-row-data";

/**
 * Plain-data twin of `ContentRow`'s default variant, used for the filtered blog view where rows
 * come from the static listing JSON instead of the server-rendered page. Keep markup in sync.
 */
export function ListingRow({ row }: { row: ListingRowData }) {
  const hasMarker = Boolean(row.topic || row.guideLabel);
  const sep = (
    <span aria-hidden className="md:hidden">
      ·
    </span>
  );
  return (
    <div className="group relative grid gap-x-6 gap-y-1 py-4 md:gap-y-0 md:items-start md:grid-cols-[9rem_minmax(0,1fr)]">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 md:col-start-1 md:row-start-1 md:flex-col md:items-start md:pt-1">
        {hasMarker && (
          <span className="inline-flex flex-wrap items-center gap-x-2">
            {row.topic && row.topicLabel && (
              <TopicLabel topic={row.topic}>{row.topicLabel}</TopicLabel>
            )}
            {row.guideLabel && (
              <>
                {row.topic && <span aria-hidden>·</span>}
                <span>{row.guideLabel}</span>
              </>
            )}
          </span>
        )}
        {hasMarker && sep}
        <span className="inline-flex flex-wrap items-center gap-x-2">
          <time dateTime={row.isoDate}>{row.dateText}</time>
          <span aria-hidden>·</span>
          <span>{row.readingText}</span>
        </span>
        {row.badge && (
          <span className="rounded border border-slate-300 px-1 text-[0.65rem] leading-4 text-slate-500">
            {row.badge}
          </span>
        )}
      </div>
      <div className="min-w-0 md:col-start-2 md:row-start-1">
        <h2 className="text-lg font-semibold leading-snug md:text-xl text-slate-900">
          <TrackedLink
            href={row.href}
            prefetch={false}
            className="underline-offset-4 decoration-violet-500 group-hover:underline after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-violet-500 group-hover:text-violet-700"
          >
            {row.title}
          </TrackedLink>
        </h2>
        <p className="mt-1 line-clamp-2 text-sm text-slate-600 md:line-clamp-1">
          {row.description}
        </p>
        {row.authorLine && <p className="mt-1 text-xs text-slate-500">{row.authorLine}</p>}
      </div>
    </div>
  );
}
