export interface Service {
	id: string;
	title: string;
	summary: string;
	description: string;
	outcomes: string[];
	/** `false` keeps a narrower engagement off the home page; `/services/` shows all. */
	featured?: boolean;
	/** A service with a long page of its own; the catalogue links to it. */
	detailHref?: string;
}

/**
 * The four engineering services plus six consulting engagements. One typed
 * source feeds both the home page section and the anchored sections on
 * `/services/`. Consulting points at one standalone page through `detailHref`;
 * the rest have no long page, so there is still no service collection.
 */
export const services: Service[] = [
	{
		id: "maintenance",
		title: "Maintenance",
		summary:
			"Dependency updates, diagnostics, bug fixes and operational support for systems that already run.",
		description:
			"A system in production still needs attention. Maintenance is the work that keeps it current and predictable, instead of waiting for a failure to force it.",
		outcomes: [
			"Framework, dependency and runtime updates",
			"Diagnostics and incident analysis",
			"Targeted fixes for known defects",
			"Operational support for a running system",
		],
	},
	{
		id: "integration",
		title: "Integration",
		summary:
			"Applications and data sources connected through documented interfaces instead of manual copying.",
		description:
			"Most systems are not alone. Integration connects them at a boundary that can be read, tested and replaced, so data stops being copied by hand between tools.",
		outcomes: [
			"Integrations between existing applications",
			"APIs and data exchange",
			"Import and export paths",
			"Replacing spreadsheet and manual synchronisation",
		],
	},
	{
		id: "modernization",
		title: "Modernization",
		summary:
			"Architecture, dependencies, data models and interfaces brought up to date without discarding what works.",
		description:
			"Old systems rarely need to be thrown away. Modernization updates the parts that block change — the framework, the data model, the interface — while the working behaviour stays.",
		outcomes: [
			"Framework and platform upgrades",
			"Architecture and data model review",
			"Interface and API modernisation",
			"Incremental migration instead of a rewrite",
		],
	},
	{
		id: "development",
		title: "Development",
		summary:
			"Applications and modules designed and built on the team's stack, with FOSS, portability and self-hosting in mind.",
		description:
			"New software is built the way we build our own products: open technologies, clear boundaries and the option to run it on your own infrastructure.",
		outcomes: [
			"New applications and internal tools",
			"Modules around an existing system",
			"A focused prototype for one problem",
			"Code that stays maintainable after handover",
		],
	},
	{
		id: "consulting",
		title: "Consulting",
		featured: false,
		detailHref: "/services/consulting/",
		summary:
			"Answers to concrete technical questions, a comparison of the realistic options, and a design document you can hand to any team.",
		description:
			"Consulting starts before a decision is made. We answer the questions the evidence supports, compare the options that are actually available, and write a design document from the inputs you provide — so the next step is a decision rather than a guess.",
		outcomes: [
			"Answers to concrete technical questions",
			"Options compared on the same criteria, with trade-offs and risks",
			"A design document with risks, acceptance criteria and next steps",
		],
	},
	{
		id: "code-review",
		title: "Code review",
		featured: false,
		summary:
			"A second read of the code that carries the risk, reported as findings you can act on rather than opinions.",
		description:
			"A code review examines a system through someone else's eyes. It looks for what will cost the most later — unclear boundaries, hidden coupling, unsafe data handling, untested paths — and writes it down in a form the team can work through.",
		outcomes: [
			"Review of a repository, a module or a single change",
			"Architecture, security and data-handling findings",
			"Recommendations ordered by impact, not by style",
			"A follow-up pass after the fixes are in",
		],
	},
	{
		id: "performance",
		title: "Performance optimization",
		featured: false,
		summary:
			"Slow pages, queries and jobs traced to their real cause, fixed where the cost is, and measured before and after.",
		description:
			"Performance work starts from measurement, not intuition. We profile the actual path — the request, the query, the background job — and change the part that spends the time, instead of wrapping a permanent problem in a cache.",
		outcomes: [
			"Profiling of requests, queries and background jobs",
			"Indexes, eager loading and query rewrites",
			"Caching only where it earns its complexity",
			"Before-and-after numbers for the slowest paths",
		],
	},
	{
		id: "rescue",
		title: "Rescue projects",
		featured: false,
		summary:
			"A stalled, drifted or unfinished system assessed, stabilised and brought back to a state that can be maintained.",
		description:
			"A rescue project is a system that stopped moving: an abandoned build, a failed handover, a codebase nobody wants to open. The work begins with an honest account of what exists, then the shortest sequence of steps that makes it run and change again.",
		outcomes: [
			"Assessment of what works, what is broken and what is missing",
			"Stabilisation of the parts that block progress",
			"A plan for the remaining work with visible priorities",
			"Handover with the system in a maintainable state",
		],
	},
	{
		id: "support-training",
		title: "Support and training",
		featured: false,
		summary:
			"Direct help for the team that owns the system: questions, debugging sessions and knowledge that stays in-house.",
		description:
			"Support and training work with the people who run the system day to day. The aim is not a permanent dependency on us, but a team that can answer its own questions, debug its own incidents and make its own technical decisions.",
		outcomes: [
			"Answers and guidance on concrete problems",
			"Debugging sessions on a live issue",
			"Pair programming and code walkthroughs",
			"Internal documentation the team keeps",
		],
	},
	{
		id: "team-augmentation",
		title: "Team augmentation",
		featured: false,
		summary:
			"Additional engineering capacity inside an existing team, for as long as the work needs it.",
		description:
			"Team augmentation adds engineering capacity to a team that already has direction. The work happens inside your repository, process and tools, so the result stays with the team instead of leaving with the engagement.",
		outcomes: [
			"Extra hands on an existing codebase",
			"Work inside your repository, process and tools",
			"Focus on a defined area or a delivery deadline",
			"Knowledge that remains in the team afterwards",
		],
	},
];

/** The four broad directions shown on the home page; `/services/` lists them all. */
export const featuredServices = services.filter((service) => service.featured !== false);
