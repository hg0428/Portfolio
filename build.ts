import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import nunjucks from "nunjucks";
import sharp from "sharp";

interface ProjectImage {
	src: string;
	alt: string;
	caption?: string;
	width?: number;
	height?: number;
}

interface Project {
	title: string;
	slug?: string;
	archivePinned?: boolean;
	homeRecent?: boolean;
	tags: string[];
	images?: (string | ProjectImage)[];
	frontImage?: string | null;
	socialImage?: Pick<ProjectImage, "src" | "alt">;
	shortDescription?: string | null;
	fullDescription?: string | null;
}

const projectsData: Project[] = await Bun.file("projects.json").json();
const featured = await Bun.file("featured.json").json();

const templates = nunjucks.configure("templates", { autoescape: true });
const siteOrigin = "https://www.hudsongouge.com";
const portrait = "/static/Media/images/photos/hudson-gouge.jpg";
templates.addGlobal("siteOrigin", siteOrigin);
templates.addGlobal("year", new Date().getFullYear());
templates.addFilter("jsonScript", (value: string) => JSON.stringify(value).replaceAll("<", "\\u003c"));

const tagLabels = [
	"AI", "LLM", "LLMs", "HTML", "CSS", "SCSS", "JavaScript", "TypeScript", "Python",
	"PyTorch", "Node.js", "C++", "NLP", "UI", "PyQt6", "2D", "3D", "2D game", "ADK",
	"Hugging Face", "AI training", "LaTeX", "PyPI", "CAS", "NumPy", "ChatML", "JSON",
	"HTML5", "HTTP", "HTTP/1", "HTTP/1.1", "HTTP/2.0", "HTML canvas", "Express.js",
	"DuckDB", "Next.js", "D3", "wgpu", "AI-generated prototype", "OpenAI", "PGP", "GQA", "MMLU", "RTX 5090", "PWA", "Socket.IO", "SwiGLU", "XOR",
	"CMake", "SCIFF", "Unicode", "PostgreSQL", "pgvector", "OpenSearch", "AI-assisted development", "AI research", "MCP",
	"iOS", "TestFlight", "On-device AI", "Bible study", "SwiftUI", "AI-generated",
	"Cloudwise Academy", "ElevenLabs", "FFmpeg", "Projxon AI",
];
const labels = new Map(tagLabels.map(tag => [tag.toLowerCase(), tag]));
const aliases = new Map([["js", "javascript"], ["ts", "typescript"], ["interpretter", "interpreter"]]);
templates.addFilter("tagName", (tag: string) => labels.get(tag) ?? tag[0].toUpperCase() + tag.slice(1));
templates.addFilter("tagQuery", encodeURIComponent);

const filenames = new Set<string>();
const projects = projectsData.map((project, chronologicalIndex) => {
	// Keep existing published filenames. A slug lets new titles change independently of URLs.
	const slug = project.slug ?? project.title.replaceAll(" ", "-");
	if (typeof slug !== "string" || !slug.trim() || !project.title.trim() || /[/\\?#%]/.test(slug) || filenames.has(slug.toLowerCase())) {
		throw new Error(`Invalid or duplicate project slug for ${project.title}`);
	}
	filenames.add(slug.toLowerCase());
	const imagePaths = (project.images ?? []).map(image => typeof image === "string" ? image : image.src);
	for (const asset of [...imagePaths, project.frontImage, project.socialImage?.src]) {
		if (asset && (!asset.startsWith("/static/") || !existsSync("client" + asset))) {
			throw new Error(`Missing local image for ${project.title}: ${asset}`);
		}
	}
	const tags = project.tags.map(tag => tag.trim().toLowerCase()).filter(Boolean);
	return {
		...project,
		chronologicalIndex,
		tags: [...new Set(tags.map(tag => aliases.get(tag) ?? tag))],
		searchTags: tags.filter(tag => aliases.has(tag)),
		url: "/projects/" + encodeURIComponent(slug) + ".html",
		summary: project.shortDescription || project.fullDescription || "",
		thumbnail: project.frontImage
			? "/static/Media/images/thumbnails/" + slug + ".webp"
			: null,
	};
});

const icons = spawnSync("bun", ["scripts/normalize-icons.ts"], { stdio: "inherit" });
if (icons.status !== 0) process.exit(icons.status ?? 1);

mkdirSync("client/static/Media/images/thumbnails", { recursive: true });
for (const { frontImage, thumbnail } of projects) {
	if (!frontImage || !thumbnail) continue;
	await sharp("client" + frontImage)
		.resize({ width: 360, height: 225, fit: "inside", withoutEnlargement: true })
		.webp({ quality: 80 })
		.toFile("client" + thumbnail);
}

interface PageMetadata {
	title: string;
	description: string;
	image?: string;
	imageAlt?: string;
	card?: "summary" | "summary_large_image";
}

const canonicalUrls: string[] = [];
function render(url: string, page: string, metadata: PageMetadata, data: object) {
	const canonical = siteOrigin + url;
	const seo = {
		...metadata,
		canonical,
		image: siteOrigin + (metadata.image ?? portrait),
		imageAlt: metadata.imageAlt ?? "Portrait of Hudson Gouge",
		card: metadata.card ?? "summary",
	};
	const html = templates.render(page + ".html", { page, seo, ...data });
	const filename = decodeURIComponent(url) + (url.endsWith("/") ? "index.html" : "");
	writeFileSync("client" + filename, html.replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n"));
	canonicalUrls.push(canonical);
}

mkdirSync("client/archive", { recursive: true });
mkdirSync("client/projects", { recursive: true });
render("/", "index", {
	title: "Hudson Gouge — AI Engineer and LaunchHelm Founder",
	description: "Hudson Gouge founded LaunchHelm for tracking and controlling live model training. He studies how to train small language models under the name Projxon AI.",
}, { projects, featured, recentProjects: projects.filter(project => project.homeRecent) });
const archiveProjects = projects.toSorted((a, b) => Number(!!b.archivePinned) - Number(!!a.archivePinned));
render("/archive/", "archive", {
	title: "Project Archive — Hudson Gouge",
	description: "Browse Hudson Gouge’s project archive, including language model experiments, developer tools, programming languages, and applications.",
}, {
	projects: archiveProjects,
	tags: [...new Set(projects.flatMap(p => p.tags))].sort((a, b) => a.localeCompare(b)),
});
const stripTags = templates.getFilter("striptags");
for (const project of projects) {
	const image = project.socialImage?.src || project.frontImage || undefined;
	const description = String(stripTags(project.summary)).replace(/\s+/g, " ").trim();
	render(project.url, "project", {
		title: `${project.title} — Hudson Gouge`,
		description: description || `${project.title}, a project from Hudson Gouge’s archive.`,
		image,
		imageAlt: project.socialImage?.alt ?? (image ? `${project.title} project image` : undefined),
		card: project.socialImage ? "summary_large_image" : "summary",
	}, { project });
}

writeFileSync("client/sitemap.xml", [
	'<?xml version="1.0" encoding="UTF-8"?>',
	'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
	...canonicalUrls.map(url => `  <url><loc>${url}</loc></url>`),
	"</urlset>",
	"",
].join("\n"));
writeFileSync("client/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`);
console.log(`Built home, archive and ${projects.length} project pages.`);
