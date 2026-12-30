import { defineCollection, z } from "astro:content";

/**
 * `description` is the one-sentence summary shown everywhere.
 * The MDX body holds the longer story and only appears on featured cards.
 */
const projectCollection = defineCollection({
    schema: z.object({
        title: z.string(),
        type: z.string(),
        featured: z.boolean().default(false),
        order: z.number().default(99),
        role: z.string().nullable().optional(),
        image: z.string().nullable().default(null),
        date: z.coerce.date(),
        description: z.string(),
        demo: z.string().url().nullable().default(null),
        sourceModel: z.string().url().nullable().default(null),
        sourceClient: z.string().url().nullable().default(null),
        sourceColab: z.string().url().nullable().default(null),
        stack: z.array(z.string()),
        contributors: z
            .array(
                z.object({
                    role: z.string(),
                    name: z.string(),
                    link: z.string().url().nullable().default(null),
                }),
            )
            .optional(),
    }),
});

export const collections = {
    projects: projectCollection,
};
