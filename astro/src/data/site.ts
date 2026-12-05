export interface NavItem {
	label: string;
	href: string;
}

export interface Principle {
	title: string;
	description: string;
}

/**
 * Small, typed site settings. Product content lives in the `products`
 * collection, services in `src/data/services.ts`; everything here is
 * interface copy, navigation or the stack.
 */
export const site = {
	name: "Delta Development",
	title: "Delta Development — open-source products and engineering services",
	description:
		"Delta Development is a FOSS-centric engineering team. We build open-source products for identity, product data, content, task tracking and website analytics, and help teams maintain, integrate, modernise and build systems on our stack.",
	url: "https://ddhq.site",
	email: "m@ddhq.site",
	github: "https://github.com/ddhq-projects",
	nav: [
		{ label: "Products", href: "/products/" },
		{ label: "Services", href: "/services/" },
		{ label: "About", href: "/about/" },
		{ label: "Contact", href: "/contact/" },
	] satisfies NavItem[],
	principles: [
		{
			title: "Open by default",
			description:
				"We build on open-source software and develop our products in the open, so the work can be read, run and questioned.",
		},
		{
			title: "Open standards",
			description:
				"We prefer documented, open interfaces to private formats, because the boundary between systems should not be a trap.",
		},
		{
			title: "Self-hosting as a real option",
			description:
				"Our products are designed to run on infrastructure you control, not only on ours.",
		},
		{
			title: "No lock-in",
			description:
				"Your data stays portable. Import, export and the ability to leave are part of the design, not an afterthought.",
		},
		{
			title: "Small, replaceable parts",
			description:
				"We build modules with clear contracts instead of a monolith that is impossible to remove once it is in place.",
		},
	] satisfies Principle[],
	stack: [
		"Laravel",
		"PHP",
		"Go",
		"Rust",
		"Jamstack",
		"Astro",
		"Next.js",
		"React",
		"shadcn/ui",
	],
} as const;
