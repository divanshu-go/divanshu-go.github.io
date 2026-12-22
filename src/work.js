// The full list of work (about 230 KB). Only the company pages and search import this,
// and both load on demand, so the home page doesn't wait for it.
import work from "./data/work.json";
import groups from "./data/groups.json";
import { highlights } from "./data";

export { work };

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
