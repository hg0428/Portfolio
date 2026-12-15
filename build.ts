import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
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
	tags: string[];
	images?: (string | ProjectImage)[];
	frontImage?: string | null;
	shortDescription?: string | null;
	fullDescription?: string | null;
}

const projectsData: Project[] = await Bun.file("projects.json").json();
const featured = await Bun.file("featured.json").json();

const nunjucks = require("nunjucks");
const templates = nunjucks.configure("templates", { autoescape: true });
templates.addGlobal("year", new Date().getFullYear());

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
	for (const asset of [...imagePaths, project.frontImage]) {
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
		filename: slug + ".html",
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

function render(file: string, page: string, data: object) {
	const html = templates.render(page + ".html", { page, ...data });
	writeFileSync("client/" + file, html.replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n"));
}

mkdirSync("client/archive", { recursive: true });
mkdirSync("client/projects", { recursive: true });
render("index.html", "index", { projects, featured, recentProjects: projects.slice(0, 3) });
const archiveProjects = projects.toSorted((a, b) => Number(!!b.archivePinned) - Number(!!a.archivePinned));
render("archive/index.html", "archive", {
	projects: archiveProjects,
	tags: [...new Set(projects.flatMap(p => p.tags))].sort((a, b) => a.localeCompare(b)),
});
for (const project of projects) {
	render("projects/" + project.filename, "project", { project });
}
console.log(`Built home, archive and ${projects.length} project pages.`);
