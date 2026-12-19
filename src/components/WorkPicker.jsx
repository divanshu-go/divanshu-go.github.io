import { useMemo, useState } from "react";
import { work } from "../selection";
import "../App.css";

const ROLES = [
  ["all", "All work"],
  ["screenpipe", "screenpipe · Mar–Sep 2026"],
  ["mediar", "Mediar · Jan 2025–Feb 2026"],
];
const AREAS = [...new Set(work.map((w) => w.area))].sort();
const fmt = (d) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-US", { month: "short", year: "numeric" });

export default function WorkPicker({ selection }) {
  const { ids, toggle, reset } = selection;
  const [role, setRole] = useState("all");
  const [area, setArea] = useState("");
  const [query, setQuery] = useState("");
  const [onlySelected, setOnlySelected] = useState(false);
  const [sort, setSort] = useState("date");
  const chosen = useMemo(() => new Set(ids), [ids]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return work
      .filter((w) => role === "all" || w.role === role)
      .filter((w) => !area || w.area === area)
      .filter((w) => !onlySelected || chosen.has(w.id))
      .filter((w) => !q || `${w.title} ${w.paragraph} ${w.repo} ${w.number ?? ""}`.toLowerCase().includes(q))
      .sort((a, b) =>
        sort === "weight" ? b.weight - a.weight || b.date.localeCompare(a.date) : b.date.localeCompare(a.date),
      );
  }, [role, area, query, onlySelected, sort, chosen]);

  const count = (r) => work.filter((w) => w.role === r && chosen.has(w.id)).length;

  return (
    <main className="picker">
      <header className="picker-head">
        <div>
          <h1>All my work</h1>
          <p>
            {work.length} merged pull requests and standalone commits across screenpipe and Mediar
            repositories. Tick an item to put its bullet on the résumé.
          </p>
        </div>
        <a className="picker-back" href="#/">View résumé →</a>
      </header>

      <div className="picker-bar">
        <div className="picker-tabs" role="tablist">
          {ROLES.map(([key, label]) => (
            <button
              key={key}
              role="tab"
              aria-selected={role === key}
              className={role === key ? "on" : ""}
              onClick={() => setRole(key)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="picker-filters">
          <input
            type="search"
            placeholder="Search titles and paragraphs"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search"
          />
          <select value={area} onChange={(e) => setArea(e.target.value)} aria-label="Area">
            <option value="">All areas</option>
            {AREAS.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
            <option value="date">Newest first</option>
            <option value="weight">Most impressive first</option>
          </select>
          <label className="picker-only">
            <input type="checkbox" checked={onlySelected} onChange={(e) => setOnlySelected(e.target.checked)} />
            Selected only
          </label>
        </div>
        <p className="picker-status">
          On résumé: <strong>{count("screenpipe")}</strong> screenpipe ·{" "}
          <strong>{count("mediar")}</strong> Mediar
          <span> · about 6 per role fits one page</span>
          <button type="button" onClick={reset}>Reset to defaults</button>
        </p>
      </div>

      <p className="picker-count">Showing {shown.length}</p>

      <ol className="picker-list">
        {shown.map((w) => (
          <li key={w.id} className={chosen.has(w.id) ? "card on" : "card"}>
            <label className="card-check">
              <input type="checkbox" checked={chosen.has(w.id)} onChange={() => toggle(w.id)} />
              <span className="sr-only">Show on résumé</span>
            </label>
            <div className="card-body">
              <div className="card-meta">
                <a href={w.url} target="_blank" rel="noreferrer">
                  {w.repo}
                  {w.kind === "pr" ? ` #${w.number}` : ` @${w.url.split("/").pop().slice(0, 7)}`}
                </a>
                <span>{fmt(w.date)}</span>
                <span>{w.area}</span>
                {w.kind === "pr" && w.commits > 1 && <span>{w.commits} commits</span>}
                {w.kind === "commit" && <span>direct commit</span>}
                <span className={`weight w${w.weight}`}>{["", "Minor", "Solid", "Standout"][w.weight]}</span>
              </div>
              <h2>{w.title}</h2>
              <p>{w.paragraph}</p>
              <p className="card-bullet"><span>Résumé bullet</span>{w.bullet}</p>
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}
