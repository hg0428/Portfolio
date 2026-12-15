import { expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dir, "../client");
const projects: { title: string; slug?: string; archivePinned?: boolean }[] =
	await Bun.file(join(root, "../projects.json")).json();
const archive = await Bun.file(join(root, "archive/index.html")).text();
const home = await Bun.file(join(root, "index.html")).text();

async function projectLinks(html: string) {
	const urls: string[] = [];
	await new HTMLRewriter().on(".project-row h3 a", {
		element(link) {
			urls.push(link.getAttribute("href")!);
		},
	}).transform(new Response(html)).text();
	return urls;
}

test("archive shows pinned projects first and home lists recent projects in source order", async () => {
	const paths = projects.map(p =>
		"/projects/" + encodeURIComponent(p.slug ?? p.title.replaceAll(" ", "-")) + ".html"
	);
	const archivePaths = [
		...paths.filter((_, index) => projects[index].archivePinned),
		...paths.filter((_, index) => !projects[index].archivePinned),
	];
	expect(new Set(paths).size).toBe(paths.length);
	expect(await projectLinks(archive)).toEqual(archivePaths);
	expect(await projectLinks(home)).toEqual(paths.slice(0, 3));
});

test("generated pages have one main heading and resolve all local links and images", async () => {
	const missing = new Set<string>();
	for (const path of ["/index.html", "/archive/index.html", ...await projectLinks(archive)]) {
		const html = await Bun.file(join(root, decodeURIComponent(path))).text();
		let headings = 0;
		function check(href: string) {
			const url = new URL(href, "https://hudsongouge.com" + path);
			if (url.origin !== "https://hudsongouge.com") return;
			const file = decodeURIComponent(url.pathname) + (url.pathname.endsWith("/") ? "index.html" : "");
			if (!existsSync(join(root, file))) missing.add(path + " → " + file);
		}
		await new HTMLRewriter()
			.on("h1", { element() { headings++; } })
			.on("[href]", { element(el) { check(el.getAttribute("href")!); } })
			.on("[src]", { element(el) { check(el.getAttribute("src")!); } })
			.on("[srcset]", { element(el) {
				for (const src of el.getAttribute("srcset")!.split(",")) check(src.trim().split(/\s+/)[0]);
			} })
			.transform(new Response(html)).text();
		expect(headings, path).toBe(1);
	}
	expect([...missing]).toEqual([]);
});
