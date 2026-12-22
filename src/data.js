import workData from "./data/work.json";
import highlights from "./data/highlights.json";
import elsewhere from "./data/elsewhere.json";
import chapters from "./data/chapters.json";

const work = workData;

export { work, highlights, elsewhere };

// A company's highlight groups, then every theme of its remaining work, so the list covers
// everything exactly once: items already in a highlight are dropped from the themes, a theme
// named like a highlight folds its new items into it, and empty themes disappear.
export const highlightsFor = (role) => {
  const curated = highlights.filter((h) => h.role === role).map((h) => ({ ...h, ids: [...h.ids] }));
  const seen = new Set(curated.flatMap((h) => h.ids));
  const byTitle = new Map(curated.map((h) => [h.title.toLowerCase(), h]));
  const themes = [];
  for (const t of Object.values(chapters).flatMap((c) => c.themes)) {
    const ids = t.ids.filter((id) => byId.get(id)?.role === role && !seen.has(id));
    ids.forEach((id) => seen.add(id));
    if (!ids.length) continue;
    const same = byTitle.get(t.title.toLowerCase());
    if (same) same.ids.push(...ids);
    else themes.push({ title: t.title, bullet: t.line, ids });
  }
  return [...curated, ...themes.sort((a, b) => b.ids.length - a.ids.length)];
};

const byId = new Map(work.map((w) => [w.id, w]));
export const itemsOf = (h) => h.ids.map((id) => byId.get(id)).filter(Boolean);

export const prCount = (role) => work.filter((w) => w.role === role && w.kind === "pr").length;
export const elsewhereCount = elsewhere.reduce((n, e) => n + e.count, 0);

export const fmtMonth = (d) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-US", { month: "short", year: "numeric" });
