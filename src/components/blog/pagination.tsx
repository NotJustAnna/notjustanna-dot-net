import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  lastPage: number;
  prevUrl?: string;
  nextUrl?: string;
  /** Base path of the paginated route, e.g. `/` or `/tech`. */
  base: string;
}

/** Page numbers around the current page, with `null` marking a gap. */
function pageWindow(currentPage: number, lastPage: number): (number | null)[] {
  const pages = new Set([1, lastPage]);
  for (let i = currentPage - 1; i <= currentPage + 1; i++) {
    if (i >= 1 && i <= lastPage) pages.add(i);
  }

  const sorted = [...pages].sort((a, b) => a - b);
  return sorted.flatMap((page, index) =>
    index > 0 && page - sorted[index - 1] > 1 ? [null, page] : [page],
  );
}

export function Pagination({
  currentPage,
  lastPage,
  prevUrl,
  nextUrl,
  base,
}: PaginationProps) {
  if (lastPage <= 1) return null;

  const hrefFor = (page: number) =>
    page === 1 ? base : `${base === '/' ? '' : base}/${page}`;

  const cell = 'inline-grid size-10 place-items-center no-underline transition-colors [&_svg]:size-5';
  const idle = `${cell} text-text hover:bg-surface-2`;

  return (
    <nav aria-label="Pagination" className="mt-6 flex items-center gap-1">
      {prevUrl ? (
        <a href={prevUrl} aria-label="Previous page" className={idle}><ChevronLeft /></a>
      ) : (
        <span aria-hidden="true" className={`${cell} text-muted opacity-50`}><ChevronLeft /></span>
      )}

      {pageWindow(currentPage, lastPage).map((page, index) =>
        page === null ? (
          <span key={`gap-${index}`} aria-hidden="true" className="select-none px-1 text-muted">
            &hellip;
          </span>
        ) : (
          <a
            key={page}
            href={hrefFor(page)}
            aria-label={`Page ${page}`}
            aria-current={page === currentPage ? 'page' : undefined}
            className={page === currentPage ? `${cell} bg-accent-fill font-semibold text-on-accent` : `${idle} tabular-nums`}
          >
            {page}
          </a>
        ),
      )}

      {nextUrl ? (
        <a href={nextUrl} aria-label="Next page" className={idle}><ChevronRight /></a>
      ) : (
        <span aria-hidden="true" className={`${cell} text-muted opacity-50`}><ChevronRight /></span>
      )}
    </nav>
  );
}
