import work from "./data/work.json";
import highlights from "./data/highlights.json";
import elsewhere from "./data/elsewhere.json";
import groups from "./data/groups.json";

export { work, highlights, elsewhere };

// Resume bullets: only the hand-written highlight groups.
export const highlightsFor = (role) => highlights.filter((h) => h.role === role);

// For a company pane (not the resume): the highlight groups, each extended with the rest of
// that company's related work, then hand-made groups for whatever fits no highlight
// (src/data/groups.json). Together they list every piece of work exactly once.
export const workGroupsFor = (role) => {
  const { add, groups: extra } = groups[role];
  const curated = highlights.filter((h) => h.role === role).map((h) => ({ ...h, ids: [...h.ids, ...(add[h.title] ?? [])] }));
  return [...curated, ...extra.map((g) => ({ title: g.title, bullet: g.line, ids: g.ids }))];
};

const byId = new Map(work.map((w) => [w.id, w]));
export const itemsOf = (h) => h.ids.map((id) => byId.get(id)).filter(Boolean);

export const prCount = (role) => work.filter((w) => w.role === role && w.kind === "pr").length;
export const elsewhereCount = elsewhere.reduce((n, e) => n + e.count, 0);

export const fmtMonth = (d) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-US", { month: "short", year: "numeric" });
