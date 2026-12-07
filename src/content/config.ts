import { defineCollection, z } from "astro:content";

const projectCollection = defineCollection({
    schema: z.object({
        title: z.string(),
        type: z.string(),
        category: z.enum(["AI & ML", "Data Analytics", "Web & Mobile"]).optional(),
        featured: z.boolean().default(false),
        metrics: z
            .array(
                z.object({
                    value: z.string(),
                    label: z.string(),
                }),
            )
            .optional(),
        role: z.string().nullable().optional(),
        hasImage: z.boolean().default(true),
        image: z.string().nullable().default(null),
        date: z.coerce.date(),
        description: z.string(),
        demo: z.string().url().nullable().default(null),
        sourceModel: z.string().url().nullable().default(null),
        sourceClient: z.string().url().nullable().default(null),
        sourceServer: z.string().url().nullable().default(null),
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
