import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			// Horizontal anchor when the hero is cropped to a square in post lists.
			heroCrop: z.enum(['left', 'center-left', 'center', 'center-right', 'right']).default('center'),
			category: z.enum(['dev', 'tech', 'ramblings']).optional(),
			// Withdrawn: the page shows only a notice, and the post is left out of every list and the feed.
			retracted: z.boolean().default(false),
			// Posts a retracted post's notice should point to instead.
			replacedBy: z.array(reference('posts')).default([]),
			highlight: z.boolean().default(false),
		}),
});

export const collections = { posts };
