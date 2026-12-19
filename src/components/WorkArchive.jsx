import { useMemo, useState } from "react";
import { fmtMonth as fmt, work } from "../data";
import "../App.css";

const ROLES = [
  ["all", "All work"],
  ["screenpipe", "screenpipe"],
  ["mediar", "Mediar"],
];
const AREAS = [...new Set(work.map((w) => w.area))].sort();

const initialRole = () => {
  const org = new URLSearchParams(window.location.search).get("org");
  return ROLES.some(([key]) => key === org) ? org : "all";
};

export default function WorkArchive() {
  const [role, setRole] = useState(initialRole);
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
    <main className="picker">
      <header className="picker-head">
        <div>
          <h1>The full archive</h1>
          <p>
            Every pull request I merged at screenpipe and Mediar, plus the commits I pushed
            directly: {work.length} pieces of work, each with the story of what changed and why.
          </p>
        </div>
        <a className="picker-back" href={import.meta.env.BASE_URL}>← Back to portfolio</a>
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
            placeholder="Search the write-ups"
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
            <option value="weight">Highlights first</option>
          </select>
        </div>
      </div>

      <p className="picker-count">Showing {shown.length}</p>

      <ol className="picker-list">
        {shown.map((w) => (
          <li key={w.id} className="card">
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
              </div>
              <h2>{w.bullet}</h2>
              <p>{w.paragraph}</p>
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}
