import { useEffect, useState } from 'react';
import { IconButton, MediaTile, Tile } from '@notjustanna/design-system';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { hueOf } from '@/lib/hues';
import { CROP_CLASS, PostLink, PostMeta, type Post } from './post-list';

/** The tile being shown: hero, big light title, description. */
function Lead({ post, shown }: { post: Post; shown: boolean }) {
  return (
    <MediaTile
      as="article"
      interactive
      aria-hidden={!shown}
      inert={!shown}
      hue={hueOf(post.data.category)}
      layout="top"
      media={post.data.heroImage && (
        <img width={1000} height={420} src={post.data.heroImage.src} alt="" className="aspect-[1000/420]" />
      )}
      className={`press h-full [grid-area:1/1] transition-opacity duration-300 motion-reduce:transition-none [&>div:first-child]:flex-none ${
        CROP_CLASS[post.data.heroCrop ?? 'center']
      } ${shown ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
    >
      <h3 className="m-0 mb-2 text-balance text-[clamp(1.5rem,3vw,2rem)] font-light leading-[1.1] tracking-[-0.03em]">
        <PostLink post={post} className="" />
      </h3>
      <PostMeta post={post} featured={false} />
      {post.data.description && <p className="m-0 mt-2 line-clamp-3 text-[0.9375rem] opacity-85">{post.data.description}</p>}
    </MediaTile>
  );
}

/** A tile waiting in the stack: title and meta only. */
function Queued({ post }: { post: Post }) {
  return (
    <Tile as="article" interactive hue={hueOf(post.data.category)} className="press h-full justify-center">
      <h3 className="m-0 mb-1 line-clamp-2 text-balance text-[1.0625rem] font-semibold leading-snug tracking-[-0.01em]">
        <PostLink post={post} className="" />
      </h3>
      <PostMeta post={post} featured={false} />
    </Tile>
  );
}

/** Tiles visible in the stack; any beyond this wait unseen at the bottom. */
const VISIBLE_STACK = 4;

/** How long each tile rests before autoplay moves on. */
const AUTOPLAY_MS = 6000;

/**
 * A pseudo-carousel: one tile shown, the rest waiting as a stack.
 * Next takes the top of the stack and sends the shown tile to the bottom; previous undoes it.
 *
 * Autoplays until the visitor interacts with it (clicks, taps, or tabs in); after that it's theirs.
 * Hovering only pauses it, and it never autoplays with reduced motion.
 */
export function FeaturedPosts({ posts }: { posts: Post[] }) {
  const [current, setCurrent] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [stopped, setStopped] = useState(false);
  const count = posts.length;

  useEffect(() => {
    if (count < 2 || stopped || hovered) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // A backgrounded tab skips its turns instead of piling them up.
    const timer = window.setInterval(() => {
      if (!document.hidden) setCurrent((i) => (i + 1) % count);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [count, stopped, hovered]);

  if (count === 0) return null;

  const step = (by: number) => setCurrent((i) => (i + by + count) % count);
  const stop = () => setStopped(true);
  const stack = Array.from({ length: Math.min(count - 1, VISIBLE_STACK) }, (_, k) => posts[(current + 1 + k) % count]);

  return (
    <div
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onPointerDownCapture={stop}
      onFocusCapture={stop}
    >
      <div className="mb-4 flex items-end gap-1">
        <h2 id="featured-heading" className="m-0 me-auto text-h1 font-light">
          <a href="/featured" className="text-text no-underline transition-colors hover:text-accent">Featured</a>
        </h2>
        {count > 1 && (
          <>
            <IconButton label="Previous featured post" onClick={() => step(-1)} className="[&_svg]:size-5">
              <ChevronLeft />
            </IconButton>
            <IconButton label="Next featured post" onClick={() => step(1)} className="[&_svg]:size-5">
              <ChevronRight />
            </IconButton>
          </>
        )}
      </div>
      <div className="grid gap-gap md:grid-cols-[4fr_3fr]">
        {/* Every lead sits in the same cell: images load up front and the height never jumps. */}
        <div className="grid">
          {posts.map((post, i) => (
            <Lead key={post.id} post={post} shown={i === current} />
          ))}
        </div>
        {stack.length > 0 && (
          <ul className="m-0 hidden list-none auto-rows-fr gap-gap p-0 md:grid" aria-label="Up next">
            {stack.map((post) => (
              <li key={post.id}>
                <Queued post={post} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
