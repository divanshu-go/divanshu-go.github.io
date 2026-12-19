import { useEffect, useState } from "react";
import work from "./data/work.json";
import highlights from "./data/highlights.json";

const KEY = "resume-selection-v1";
const defaults = work.filter((w) => w.featured).map((w) => w.id);

export function useSelection() {
  const [ids, setIds] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      if (Array.isArray(saved)) return saved;
    } catch {
      // Corrupt storage falls back to the defaults.
    }
    return defaults;
  });
  useEffect(() => localStorage.setItem(KEY, JSON.stringify(ids)), [ids]);
  const toggle = (id) =>
    setIds((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  const reset = () => setIds(defaults);
  return { ids, toggle, reset, setIds };
}

// Résumé bullets for one role. A highlight condenses several items into one
// bullet and appears when any of its items is selected; selected items no
// highlight covers keep their own bullet.
export function bulletsFor(role, ids) {
  const set = new Set(ids);
  const grouped = highlights
    .filter((h) => h.role === role && h.ids.some((id) => set.has(id)))
    .map((h) => ({ key: h.ids[0], text: h.bullet }));
  const covered = new Set(highlights.flatMap((h) => h.ids));
  const single = work
    .filter((w) => w.role === role && set.has(w.id) && !covered.has(w.id))
    .sort((a, b) => b.weight - a.weight || b.date.localeCompare(a.date))
    .map((w) => ({ key: w.id, text: w.bullet }));
  return [...grouped, ...single];
}

export { work };
