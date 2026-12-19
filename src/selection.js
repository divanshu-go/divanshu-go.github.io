import { useEffect, useState } from "react";
import work from "./data/work.json";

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

// Selected items for one role, strongest first.
export function selectedFor(role, ids) {
  const set = new Set(ids);
  return work
    .filter((w) => w.role === role && set.has(w.id))
    .sort((a, b) => b.weight - a.weight || b.date.localeCompare(a.date));
}

export { work };
