import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const products = defineCollection({
	loader: glob({ pattern: "*.md", base: "./src/content/products" }),
	schema: z.object({
		name: z.string().min(1),
		category: z.string().min(1),
		tagline: z.string().min(1),
		description: z.string().min(1),
		order: z.number().int(),
		status: z.string().min(1).optional(),
		repositoryUrl: z.url().optional(),
		docsUrl: z.url().optional(),
	}),
});

export const collections = { products };
