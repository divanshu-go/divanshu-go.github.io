import highlights from "./data/highlights.json";

export { highlights };

// Resume bullets: only the hand-written highlight groups.
export const highlightsFor = (role) => highlights.filter((h) => h.role === role);

export const fmtMonth = (d) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-US", { month: "short", year: "numeric" });
