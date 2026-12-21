import type { ImageMetadata } from 'astro';
import type { ReactNode } from 'react';
import { hueOf } from '@/lib/hues';
import { CategoryPill } from './category-pill';
import { FormattedDate } from './formatted-date';

interface PostArticleProps {
  title: string;
  pubDate: Date;
  updatedDate?: Date;
  category?: 'dev' | 'tech' | 'ramblings';
  heroImage?: ImageMetadata;
  children?: ReactNode;
}

/** The article is one tall surface; the hero is full-bleed with the section's seam under it. */
export function PostArticle({ title, pubDate, updatedDate, category, heroImage, children }: PostArticleProps) {
  return (
    <article data-hue={hueOf(category)} className="mx-auto max-w-[60rem] bg-surface max-[57.75rem]:-mx-4">
      {heroImage ? (
        <img
          width={1020}
          height={510}
          src={heroImage.src}
          alt=""
          className="mb-seam block w-full object-cover [box-shadow:0_var(--ds-seam)_0_0_var(--ds-hue)]"
        />
      ) : (
        <div aria-hidden="true" className="h-seam bg-hue" />
      )}
      <div className="px-4 py-8 sm:px-8 md:px-12 md:py-12">
        <header className="mb-8 md:mb-10">
          <h1 className="m-0 text-balance text-[clamp(2.25rem,6vw,3.75rem)] font-light leading-[1.05] tracking-[-0.035em]">
            {title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-muted">
            <span>
              <FormattedDate date={pubDate} />
              {updatedDate && (
                <>
                  , updated <FormattedDate date={updatedDate} />
                </>
              )}
            </span>
            {category && <CategoryPill category={category} />}
          </div>
        </header>
        <div className="prose">{children}</div>
      </div>
    </article>
  );
}
