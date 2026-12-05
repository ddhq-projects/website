import { getCollection, type CollectionEntry } from "astro:content";

export type Product = CollectionEntry<"products">;

export interface TocItem {
	id: string;
	label: string;
}

/**
 * Products ordered explicitly by `order`: `getCollection()` does not
 * guarantee an order of its own.
 */
export async function getProducts(): Promise<Product[]> {
	const products = await getCollection("products");
	return products.sort((a, b) => a.data.order - b.data.order);
}

export function formatOrder(order: number): string {
	return String(order).padStart(2, "0");
}

/**
 * Builds the in-page navigation from the second-level headings of a product
 * body. Ids follow the slugs Astro generates for Markdown headings.
 */
export function getMarkdownToc(body: string | undefined): TocItem[] {
	if (!body) return [];

	return body
		.split("\n")
		.filter((line) => line.startsWith("## "))
		.map((line) => {
			const label = line.slice(3).trim();
			return { id: slugify(label), label };
		});
}

function slugify(value: string): string {
	return value
		.toLowerCase()
		.replace(/[^\p{L}\p{N}\s-]/gu, "")
		.trim()
		.replace(/\s+/g, "-");
}
