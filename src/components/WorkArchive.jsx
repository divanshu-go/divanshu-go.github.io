import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { fmtMonth as fmt, work } from "../data";
import screenpipeLogo from "../assets/screenpipe.png";
import mediarLogo from "../assets/mediar.svg";

const ROLES = [
  ["all", "All", null],
  ["screenpipe", "screenpipe", screenpipeLogo],
  ["mediar", "Mediar", mediarLogo],
];
const SORTS = [
  ["weight", "Highlights first"],
  ["date", "Newest first"],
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
  const [sort, setSort] = useState("weight");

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

      {slot &&
        createPortal(
          <div className="ar-bar">
            <div className="segmented" role="tablist" aria-label="Company">
              {ROLES.map(([key, label, logo]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={role === key}
                  className={role === key ? "on" : ""}
                  onClick={() => setRole(key)}
                >
                  {logo && <img src={logo} alt="" />}
                  {label}
                </button>
              ))}
            </div>
            <SearchButton query={query} setQuery={setQuery} />
            <MoreMenu area={area} setArea={setArea} sort={sort} setSort={setSort} />
          </div>,
          slot,
        )}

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

// A round search button that expands into a field, like a macOS toolbar.
function SearchButton({ query, setQuery }) {
  const [open, setOpen] = useState(false);
  const input = useRef(null);
  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);
  const expanded = open || query;
  return (
    <div className={`tb-search${expanded ? " open" : ""}`}>
      <button type="button" className="tb-round" onClick={() => setOpen(true)} aria-label="Search" title="Search">
        <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.6" /><path d="m10.4 10.4 3.4 3.4" /></svg>
      </button>
      {expanded && (
        <input
          ref={input}
          type="search"
          placeholder="Search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onBlur={() => setOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && (setQuery(""), setOpen(false))}
          aria-label="Search the archive"
        />
      )}
    </div>
  );
}

// The "⋯" menu holding sort order and the area filter.
function MoreMenu({ area, setArea, sort, setSort }) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (e.type === "keydown" ? e.key === "Escape" : !root.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);
  const pick = (fn, v) => () => {
    fn(v);
    setOpen(false);
  };
  const Item = ({ on, onClick, children }) => (
    <button type="button" role="menuitemradio" aria-checked={on} className="menu-item" onClick={onClick}>
      <span className="menu-check">{on ? "✓" : ""}</span>
      {children}
    </button>
  );
  return (
    <div className="tb-more" ref={root}>
      <button
        type="button"
        className={`tb-round${area ? " filtered" : ""}`}
        onClick={() => setOpen((o) => !o)}
        aria-label="Sort and filter"
        aria-haspopup="menu"
        aria-expanded={open}
        title="Sort and filter"
      >
        <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.3" /><circle cx="8" cy="8" r="1.3" /><circle cx="13" cy="8" r="1.3" /></svg>
      </button>
      {open && (
        <div className="menu glass" role="menu">
          <p className="menu-heading">Sort</p>
          {SORTS.map(([v, label]) => (
            <Item key={v} on={sort === v} onClick={pick(setSort, v)}>{label}</Item>
          ))}
          <hr />
          <p className="menu-heading">Area</p>
          <Item on={!area} onClick={pick(setArea, "")}>All areas</Item>
          {AREAS.map((a) => (
            <Item key={a} on={area === a} onClick={pick(setArea, a)}>{a}</Item>
          ))}
        </div>
      )}
    </div>
  );
}
