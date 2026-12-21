import type { Hue } from '@notjustanna/design-system';
import type { Category } from './posts';

/** Each section owns a hue, so a post carries its section's colour everywhere it appears. */
export const CATEGORY_HUE: Record<Category, Hue> = {
  dev: 'ember',
  tech: 'amber',
  ramblings: 'chili',
};

export const FEATURED_HUE: Hue = 'heather';
export const ABOUT_HUE: Hue = 'amber';
/** The "all posts" pivot (and any post without a category): neutral, since it spans every section. */
export const DEFAULT_HUE: Hue = 'contrast';

export const hueOf = (category?: Category): Hue => (category ? CATEGORY_HUE[category] : DEFAULT_HUE);

export const CATEGORY_LABEL: Record<Category, string> = {
  dev: 'Development',
  tech: 'Tech',
  ramblings: 'Ramblings',
};
