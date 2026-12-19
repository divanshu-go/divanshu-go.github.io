import work from "./data/work.json";
import highlights from "./data/highlights.json";
import elsewhere from "./data/elsewhere.json";

export { work, highlights, elsewhere };

export const highlightsFor = (role) => highlights.filter((h) => h.role === role);

const byId = new Map(work.map((w) => [w.id, w]));
export const itemsOf = (h) => h.ids.map((id) => byId.get(id)).filter(Boolean);

export const prCount = (role) => work.filter((w) => w.role === role && w.kind === "pr").length;
export const elsewhereCount = elsewhere.reduce((n, e) => n + e.count, 0);

export const fmtMonth = (d) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-US", { month: "short", year: "numeric" });
