import Link from "next/link";

interface PaginationProps {
  label: string;
  previous: { href: string; label: string } | null;
  next: { href: string; label: string } | null;
  /** Already formatted, e.g. "Strona 2 z 5". */
  status: string;
}

const linkClasses =
  "inline-flex items-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-violet-300 hover:text-violet-700";

/** Prev/next links for statically generated listing pages. Newer is "previous". */
export function Pagination({ label, previous, next, status }: PaginationProps) {
  return (
    <nav aria-label={label} className="flex items-center justify-between gap-4 pt-2">
      <div className="min-w-0 flex-1">
        {previous && (
          <Link href={previous.href} prefetch={false} rel="prev" className={linkClasses}>
            <span aria-hidden className="mr-2">
              ←
            </span>
            {previous.label}
          </Link>
        )}
      </div>
      <p className="shrink-0 text-sm text-slate-500">{status}</p>
      <div className="min-w-0 flex flex-1 justify-end">
        {next && (
          <Link href={next.href} prefetch={false} rel="next" className={linkClasses}>
            {next.label}
            <span aria-hidden className="ml-2">
              →
            </span>
          </Link>
        )}
      </div>
    </nav>
  );
}
