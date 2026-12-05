import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { dirname, extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const projectDirectory = resolve(scriptDirectory, "..");

// Environment variables win over files. `astro/.env` wins over the repository
// root `.env`, which is read as a fallback for shared local settings.
const envFiles = [join(projectDirectory, ".env"), join(projectDirectory, "..", ".env")];

for (const envFile of envFiles) {
	if (existsSync(envFile)) {
		process.loadEnvFile(envFile);
	}
}

const requiredVariables = ["BUNNY_STORAGE_ZONE", "BUNNY_STORAGE_KEY", "BUNNY_PULLZONE_ID", "BUNNY_API_KEY"];
const missingVariables = requiredVariables.filter((name) => !process.env[name]);

if (missingVariables.length > 0) {
	throw new Error(
		`Missing Bunny deployment settings: ${missingVariables.join(", ")}.\n` +
			"Bunny is an alternative publishing channel; production is published by `make deploy` (GitHub Pages).\n" +
			"To use Bunny, fill astro/.env with the values listed in astro/.env.example.",
	);
}

const distDirectory = join(projectDirectory, "dist");

if (!existsSync(distDirectory)) {
	throw new Error("The Astro build output is missing. Run `npm run build` first.");
}

const contentTypes = {
	".css": "text/css; charset=utf-8",
	".html": "text/html; charset=utf-8",
	".ico": "image/x-icon",
	".js": "text/javascript; charset=utf-8",
	".json": "application/json; charset=utf-8",
	".svg": "image/svg+xml",
	".txt": "text/plain; charset=utf-8",
	".webp": "image/webp",
	".woff": "font/woff",
	".woff2": "font/woff2",
};

async function collectFiles(directory) {
	const entries = await readdir(directory, { withFileTypes: true });
	const files = await Promise.all(
		entries.map(async (entry) => {
			const entryPath = join(directory, entry.name);
			return entry.isDirectory() ? collectFiles(entryPath) : [entryPath];
		}),
	);

	return files.flat();
}

function storageUrl(filePath) {
	const storageHost = process.env.BUNNY_STORAGE_HOST || "storage.bunnycdn.com";
	const storageZone = encodeURIComponent(process.env.BUNNY_STORAGE_ZONE);
	const filePathInZone = relative(distDirectory, filePath)
		.split("/")
		.map(encodeURIComponent)
		.join("/");

	return `https://${storageHost}/${storageZone}/${filePathInZone}`;
}

async function upload(filePath) {
	const content = await readFile(filePath);
	const response = await fetch(storageUrl(filePath), {
		method: "PUT",
		headers: {
			AccessKey: process.env.BUNNY_STORAGE_KEY,
			"Content-Type": contentTypes[extname(filePath)] ?? "application/octet-stream",
		},
		body: content,
	});

	if (!response.ok) {
		throw new Error(`Could not upload ${relative(distDirectory, filePath)}: ${response.status} ${response.statusText}`);
	}
}

async function runInBatches(items, limit, operation) {
	for (let index = 0; index < items.length; index += limit) {
		await Promise.all(items.slice(index, index + limit).map(operation));
	}
}

const files = await collectFiles(distDirectory);
await runInBatches(files, 5, upload);

const purgeResponse = await fetch(`https://api.bunny.net/pullzone/${encodeURIComponent(process.env.BUNNY_PULLZONE_ID)}/purgeCache`, {
	method: "POST",
	headers: { AccessKey: process.env.BUNNY_API_KEY },
});

if (!purgeResponse.ok) {
	throw new Error(`Could not purge Bunny Pull Zone cache: ${purgeResponse.status} ${purgeResponse.statusText}`);
}

console.log(`Uploaded ${files.length} files and purged the Bunny Pull Zone cache.`);
