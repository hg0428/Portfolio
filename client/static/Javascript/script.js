// The unfiltered list stays usable when JavaScript is disabled.
const search = document.querySelector("#archive-search");
const tag = document.querySelector("#archive-tag");
const sort = document.querySelector("#archive-sort");
const reset = document.querySelector("#reset");
const list = document.querySelector("#projects-list-wrapper");
const summary = document.querySelector("#archive-search-summary");
const empty = document.querySelector("#archive-empty-state");

const projects = Array.from(list.children, (row, index) => {
  const title = row.querySelector("h3").textContent.toLowerCase();
  const description = row.querySelector("p")?.textContent.toLowerCase() ?? "";
  const tags = JSON.parse(row.dataset.tags);
  const text = [title, description, row.dataset.keywords, ...tags].join(" ");
  const chronologicalIndex = Number(row.dataset.chronology ?? index);
  return { row, title, tags, text, chronologicalIndex };
});

const url = new URL(location.href);
search.value = url.searchParams.get("q") ?? "";
tag.value = url.searchParams.get("tag") ?? "";
sort.value = url.searchParams.get("sort") ?? "relevance";
if (tag.selectedIndex < 0) tag.selectedIndex = 0;
if (sort.selectedIndex < 0) sort.selectedIndex = 0;

function relevance(project, query, terms) {
  if (!query) return 0;
  if (project.title === query) return 100;
  if (project.title.includes(query)) return 80;
  if (project.tags.includes(query)) return 60;
  return terms.reduce((score, term) => score +
    (project.title.includes(term) ? 4 : project.tags.includes(term) ? 2 : 0), 0);
}

function render() {
  const query = search.value.trim().toLowerCase();
  const terms = query.split(/\s+/).filter(Boolean);
  const filtered = projects.filter(project =>
    (!tag.value || project.tags.includes(tag.value)) &&
    terms.every(term => project.text.includes(term))
  );

  if (sort.value === "newest" || sort.value === "oldest") {
    const direction = sort.value === "newest" ? 1 : -1;
    filtered.sort((a, b) => direction * (a.chronologicalIndex - b.chronologicalIndex));
  }
  if (sort.value.startsWith("title-")) {
    const direction = sort.value === "title-asc" ? 1 : -1;
    filtered.sort((a, b) => direction * a.title.localeCompare(b.title));
  }
  if (sort.value === "relevance" && query) {
    const scores = new Map(filtered.map(p => [p, relevance(p, query, terms)]));
    filtered.sort((a, b) => scores.get(b) - scores.get(a));
  }

  list.replaceChildren(...filtered.map(p => p.row));
  const count = filtered.length;
  summary.textContent = query || tag.value
    ? `${count} of ${projects.length} projects`
    : `${count} projects`;
  empty.hidden = count > 0;
  reset.hidden = !query && !tag.value && sort.value === "relevance";
}

function update() {
  render();
  const params = url.searchParams;
  for (const [key, value] of Object.entries({
    q: search.value.trim(), tag: tag.value, sort: sort.value === "relevance" ? "" : sort.value,
  })) {
    if (value) params.set(key, value);
    else params.delete(key);
  }
  if (url.href !== location.href && location.protocol !== "file:") {
    history.replaceState(null, "", url);
  }
}

search.addEventListener("input", update);
tag.addEventListener("change", update);
sort.addEventListener("change", update);
reset.addEventListener("click", () => {
  search.value = "";
  tag.value = "";
  sort.value = "relevance";
  update();
  search.focus();
});
document.querySelector(".toolbar").hidden = false;
render();
