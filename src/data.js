import highlights from "./data/highlights.json";
import elsewhere from "./data/elsewhere.json";

export { highlights, elsewhere };

// Resume bullets: only the hand-written highlight groups.
export const highlightsFor = (role) => highlights.filter((h) => h.role === role);

export const elsewhereCount = elsewhere.reduce((n, e) => n + e.count, 0);

export const fmtMonth = (d) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-US", { month: "short", year: "numeric" });
