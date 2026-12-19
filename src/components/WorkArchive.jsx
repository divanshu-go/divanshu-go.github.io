import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { fmtMonth as fmt, work } from "../data";

const ROLES = [
  ["all", "All"],
  ["screenpipe", "screenpipe"],
  ["mediar", "Mediar"],
];
const AREAS = [...new Set(work.map((w) => w.area))].sort();

const roleFromUrl = () => {
  const org = new URLSearchParams(window.location.search).get("org");
  return ROLES.some(([key]) => key === org) ? org : "all";
};

// The full archive as a pane: a segmented control, search and a list of
// expandable rows, like a Mail or Notes list.
export default function WorkArchive({ slot }) {
  const [role, setRole] = useState(roleFromUrl);
  const [area, setArea] = useState("");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("date");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return work
      .filter((w) => role === "all" || w.role === role)
      .filter((w) => !area || w.area === area)
      .filter((w) => !q || `${w.bullet} ${w.paragraph} ${w.repo} ${w.number ?? ""}`.toLowerCase().includes(q))
      .sort((a, b) =>
        sort === "weight" ? b.weight - a.weight || b.date.localeCompare(a.date) : b.date.localeCompare(a.date),
      );
  }, [role, area, query, sort]);

  return (
    <div className="ar">
      <p className="pane-lede">
        Every pull request I merged at screenpipe and Mediar, plus the commits I pushed directly:{" "}
        {work.length} pieces of work, each with the story of what changed and why.
      </p>

      {slot && createPortal(
      <div className="ar-bar">
        <div className="segmented" role="tablist" aria-label="Company">
          {ROLES.map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={role === key}
              className={role === key ? "on" : ""}
              onClick={() => setRole(key)}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="search">
          <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.6" /><path d="m10.4 10.4 3.4 3.4" /></svg>
          <input type="search" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search the archive" />
        </label>
        <select value={area} onChange={(e) => setArea(e.target.value)} aria-label="Area">
          <option value="">All areas</option>
          {AREAS.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
          <option value="date">Newest first</option>
          <option value="weight">Highlights first</option>
        </select>
      </div>
      , slot)}

      <p className="ar-count">{shown.length} items</p>

      <ol className="card list">
        {shown.map((w) => (
          <li key={w.id}>
            <details className="ar-row">
              <summary>
                <span className="ar-title">{w.bullet}</span>
                <span className="ar-meta">
                  {w.repo.split("/")[1]} {w.kind === "pr" ? `#${w.number}` : "commit"} · {fmt(w.date)} · {w.area}
                </span>
              </summary>
              <p>{w.paragraph}</p>
              <a href={w.url} target="_blank" rel="noreferrer">
                View on GitHub ↗
              </a>
            </details>
          </li>
        ))}
      </ol>
    </div>
  );
}
