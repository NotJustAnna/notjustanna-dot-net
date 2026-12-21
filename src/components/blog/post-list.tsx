import type { ImageMetadata } from 'astro';
import { MediaTile, Tile } from '@notjustanna/design-system';
import { hueOf } from '@/lib/hues';
import { CategoryPill, FeaturedPill } from './category-pill';
import { FormattedDate } from './formatted-date';

export type Post = {
  id: string;
  data: {
    title: string;
    pubDate: Date;
    updatedDate?: Date;
    description?: string | null;
    category?: 'dev' | 'tech' | 'ramblings';
    heroImage?: ImageMetadata;
    heroCrop?: 'left' | 'center-left' | 'center' | 'center-right' | 'right';
    highlight?: boolean;
  };
};

/** Static class names so Tailwind picks them up. */
export const CROP_CLASS = {
  center: '[&_img]:object-center',
  left: '[&_img]:object-left',
  'center-left': '[&_img]:object-[25%_50%]',
  'center-right': '[&_img]:object-[75%_50%]',
  right: '[&_img]:object-right',
} as const;

/**
 * Date, category and featured marker. `compact` is for list rows: on phones the row is a fixed
 * 104px tall next to its square image, so the meta must stay on one line (no "Updated" prefix,
 * tighter gap, the category truncates) or it squeezes the title.
 */
export function PostMeta({ post, featured = true, compact = false }: { post: Post; featured?: boolean; compact?: boolean }) {
  return (
    <div
      className={`flex items-center gap-y-1 text-caption opacity-80 ${
        compact ? 'min-w-0 flex-nowrap gap-x-3 sm:flex-wrap sm:gap-x-4' : 'flex-wrap gap-x-4'
      }`}
    >
      <span className="shrink-0">
        {post.data.updatedDate ? (
          <>
            <span className={compact ? 'max-sm:hidden' : undefined}>Updated </span>
            <FormattedDate date={post.data.updatedDate} />
          </>
        ) : (
          <FormattedDate date={post.data.pubDate} />
        )}
      </span>
      {post.data.category && (
        <span className={compact ? 'flex min-w-0' : undefined}>
          <CategoryPill category={post.data.category} />
        </span>
      )}
      {featured && post.data.highlight && (
        <span className={compact ? 'max-sm:hidden' : undefined}>
          <FeaturedPill />
        </span>
      )}
    </div>
  );
}

/** The title doubles as the tile's link: its ::after stretches over the whole tile. */
export function PostLink({ post, className }: { post: Post; className: string }) {
  return (
    <a href={`/post/${post.id}/`} className={`${className} text-inherit no-underline after:absolute after:inset-0 after:content-['']`}>
      {post.data.title}
    </a>
  );
}

/** Lead post: full-bleed hero on top, the seam under it, big light title. */
function LeadPost({ post }: { post: Post }) {
  const crop = CROP_CLASS[post.data.heroCrop ?? 'center'];
  return (
    <MediaTile
      as="article"
      interactive
      hue={hueOf(post.data.category)}
      layout="top"
      media={post.data.heroImage && (
        <img width={1200} height={504} src={post.data.heroImage.src} alt="" className="aspect-[1000/420]" />
      )}
      className={`press [&>div:first-child]:flex-none ${crop}`}
    >
      <h2 className="m-0 mb-2 text-balance text-[clamp(1.75rem,3.6vw,2.5rem)] font-light leading-[1.1] tracking-[-0.03em]">
        <PostLink post={post} className="" />
      </h2>
      <PostMeta post={post} />
      {post.data.description && <p className="m-0 mt-3 max-w-2xl text-[1.0625rem] opacity-85">{post.data.description}</p>}
    </MediaTile>
  );
}

/**
 * The row from v0, now a v1 media tile: square image at full height on the left,
 * the seam where it meets the text, the whole thing flooding with the section's hue.
 */
function RowPost({ post }: { post: Post }) {
  const hue = hueOf(post.data.category);
  const body = (
    <>
      <h2 className="m-0 mb-1 line-clamp-2 shrink-0 text-balance text-[1.0625rem] font-semibold leading-snug tracking-[-0.01em] sm:text-title">
        <PostLink post={post} className="" />
      </h2>
      <PostMeta post={post} compact />
      {post.data.description && (
        <p className="m-0 mt-1.5 line-clamp-2 text-small opacity-85 max-sm:hidden">{post.data.description}</p>
      )}
    </>
  );
  if (!post.data.heroImage) {
    return (
      <Tile as="article" interactive hue={hue} className="press min-h-[6.5rem] justify-center sm:min-h-[9.625rem]">
        {body}
      </Tile>
    );
  }
  return (
    <MediaTile
      as="article"
      interactive
      hue={hue}
      layout="left"
      compact
      className={`press h-[6.5rem] sm:h-[9.625rem] ${CROP_CLASS[post.data.heroCrop ?? 'center']}`}
      media={<img width={308} height={308} src={post.data.heroImage.src} alt="" loading="lazy" />}
    >
      {body}
    </MediaTile>
  );
}

export function PostList({
  posts,
  featureFirst = true,
}: {
  posts: Post[];
  /** Render the first post large, with its hero at full width. Off past page 1. */
  featureFirst?: boolean;
}) {
  return (
    <ul className="m-0 flex list-none flex-col gap-gap p-0">
      {posts.map((post, i) => (
        <li key={post.id}>{featureFirst && i === 0 ? <LeadPost post={post} /> : <RowPost post={post} />}</li>
      ))}
    </ul>
  );
}
