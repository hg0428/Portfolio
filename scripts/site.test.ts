import { expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dir, "../client");
const projects: { title: string; slug?: string; archivePinned?: boolean; homeRecent?: boolean }[] =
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

test("archive shows pinned projects first and home lists only the selected recent projects", async () => {
	const paths = projects.map(p =>
		"/projects/" + encodeURIComponent(p.slug ?? p.title.replaceAll(" ", "-")) + ".html"
	);
	const archivePaths = [
		...paths.filter((_, index) => projects[index].archivePinned),
		...paths.filter((_, index) => !projects[index].archivePinned),
	];
	expect(new Set(paths).size).toBe(paths.length);
	expect(await projectLinks(archive)).toEqual(archivePaths);
	const recent = await projectLinks(home);
	expect(recent).toEqual(paths.filter((_, index) => projects[index].homeRecent));
	expect(recent.length).toBeGreaterThan(0);
	expect(recent).not.toContain("/projects/Binah.html");
});

test("generated pages have one main heading, resolve local assets, and match the sitemap", async () => {
	const origin = "https://www.hudsongouge.com";
	const paths = ["/", "/archive/", ...await projectLinks(archive)];
	const sitemap = await Bun.file(join(root, "sitemap.xml")).text();
	const robots = await Bun.file(join(root, "robots.txt")).text();
	const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1]);
	expect(urls.toSorted()).toEqual(paths.map(path => origin + path).toSorted());
	expect(robots).toContain(`Sitemap: ${origin}/sitemap.xml\n`);

	const missing = new Set<string>();
	for (const path of paths) {
		const file = decodeURIComponent(path) + (path.endsWith("/") ? "index.html" : "");
		const html = await Bun.file(join(root, file)).text();
		let headings = 0;
		const canonicals: string[] = [];
		const descriptions: string[] = [];
		const socialUrls: string[] = [];
		function check(href: string) {
			const url = new URL(href, origin + path);
			if (url.origin !== origin) return;
			const file = decodeURIComponent(url.pathname) + (url.pathname.endsWith("/") ? "index.html" : "");
			if (!existsSync(join(root, file))) missing.add(path + " → " + file);
		}
		await new HTMLRewriter()
			.on("h1", { element() { headings++; } })
			.on('link[rel="canonical"]', { element(el) { canonicals.push(el.getAttribute("href")!); } })
			.on('meta[name="description"]', { element(el) { descriptions.push(el.getAttribute("content")!); } })
			.on('meta[property="og:url"]', { element(el) { socialUrls.push(el.getAttribute("content")!); } })
			.on('meta[property="og:image"]', { element(el) { check(el.getAttribute("content")!); } })
			.on("[href]", { element(el) { check(el.getAttribute("href")!); } })
			.on("[src]", { element(el) { check(el.getAttribute("src")!); } })
			.on("[srcset]", { element(el) {
				for (const src of el.getAttribute("srcset")!.split(",")) check(src.trim().split(/\s+/)[0]);
			} })
			.transform(new Response(html)).text();
		expect(headings, path).toBe(1);
		expect(canonicals, path).toEqual([origin + path]);
		expect(socialUrls, path).toEqual(canonicals);
		expect(descriptions, path).toHaveLength(1);
		expect(descriptions[0].trim(), path).not.toBe("");
	}
	expect([...missing]).toEqual([]);
});
