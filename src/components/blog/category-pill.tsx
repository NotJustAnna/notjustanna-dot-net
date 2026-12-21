import type { Category } from '@/lib/posts';
import { CATEGORY_HUE, CATEGORY_LABEL, FEATURED_HUE } from '@/lib/hues';

const hrefs = {
  dev: '/development',
  tech: '/tech',
  ramblings: '/ramblings',
} as const;

const pill =
  'relative z-10 inline-flex max-w-full min-w-0 items-center gap-1.5 no-underline text-inherit hover:underline underline-offset-2 before:size-2 before:bg-hue before:shrink-0 before:content-[""] group-hover/tile:before:bg-current';

/** The category as a hue-dot label linking to its page. Sits above a tile's stretched link. */
export function CategoryPill({ category }: { category: Category }) {
  return (
    <a href={hrefs[category]} data-hue={CATEGORY_HUE[category]} className={pill}>
      <span className="min-w-0 truncate">{CATEGORY_LABEL[category]}</span>
    </a>
  );
}

export function FeaturedPill() {
  return (
    <a href="/featured" data-hue={FEATURED_HUE} className={pill}>
      Featured
    </a>
  );
}
