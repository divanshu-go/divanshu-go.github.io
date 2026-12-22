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

// The archive's 15 fine-grained areas, grouped into 8 chapters. Order: largest first,
// and the first four take the wide tiles on desktop.
const CHAPTERS = [
  { key: "os", title: "Three operating systems", sub: "macOS, Windows and Linux", hue: 222, areas: ["Platform: macOS", "Platform: Windows", "Platform: Linux"] },
  { key: "shipping", title: "Shipping", sub: "Releases, CI and docs", hue: 18, areas: ["Build, CI and releases", "Docs and DX"] },
  { key: "app", title: "The desktop app", sub: "Interface and everyday polish", hue: 268, areas: ["Desktop app and UI"] },
  { key: "audio", title: "Audio", sub: "Recording and audio devices", hue: 330, areas: ["Audio"] },
  { key: "terminator", title: "Terminator", sub: "The automation engine and its SDKs", hue: 190, areas: ["Automation engine", "Bindings and SDKs"] },
  { key: "hardening", title: "Hardening", sub: "Security, tests and performance", hue: 150, areas: ["Security and auth", "Testing", "Performance", "Other"] },
  { key: "agents", title: "AI agents", sub: "Chat and coding agents", hue: 42, areas: ["AI agents and chat"] },
  { key: "capture", title: "Seeing the screen", sub: "Screen capture and OCR", hue: 245, areas: ["Capture and OCR"] },
].map((c) => ({ ...c, items: work.filter((w) => c.areas.includes(w.area)) }));

const byWeight = (a, b) => b.weight - a.weight || b.date.localeCompare(a.date);
const byDate = (a, b) => b.date.localeCompare(a.date);
const tally = (items) => {
  const prs = items.filter((w) => w.kind === "pr").length;
  const commits = items.length - prs;
  return `${prs} PRs${commits ? ` · ${commits} commit${commits > 1 ? "s" : ""}` : ""}`;
};

const roleFromUrl = () => {
  const org = new URLSearchParams(window.location.search).get("org");
  return ROLES.some(([key]) => key === org) ? org : "all";
};

// Generative cover: one dot per piece of work in the chapter, oldest at the centre of a
// sunflower spiral. Warm dots are screenpipe, cyan dots Mediar; bigger dots are bigger work.
function Cover({ chapter }) {
  const { key, hue, items } = chapter;
  const list = [...items].sort((a, b) => a.date.localeCompare(b.date));
  const spread = 96 / Math.sqrt(list.length);
  const size = Math.min(1.6, Math.sqrt(40 / list.length));
  const dots = list.map((w, i) => {
    const a = i * 2.39996;
    const r = spread * Math.sqrt(i + 0.6);
    return { x: 200 + Math.cos(a) * r * 1.55, y: 120 + Math.sin(a) * r, r: (1.6 + w.weight * 1.5) * size, mediar: w.role === "mediar" };
  });
  return (
    <svg className="ch-cover" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`bg-${key}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={`hsl(${hue} 55% 20%)`} />
          <stop offset="1" stopColor={`hsl(${hue + 40} 60% 7%)`} />
        </linearGradient>
        <radialGradient id={`glow-${key}`}>
          <stop offset="0" stopColor={`hsl(${hue} 90% 62% / .55)`} />
          <stop offset="1" stopColor={`hsl(${hue} 90% 62% / 0)`} />
        </radialGradient>
        <filter id={`blur-${key}`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
      </defs>
      <rect width="400" height="240" fill={`url(#bg-${key})`} />
      <ellipse cx="200" cy="120" rx="190" ry="120" fill={`url(#glow-${key})`} />
      <polyline points={dots.map((d) => `${d.x.toFixed(1)},${d.y.toFixed(1)}`).join(" ")} fill="none" stroke="#fff" strokeOpacity=".09" strokeWidth=".8" />
      <g filter={`url(#blur-${key})`} opacity=".85">
        {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r * 1.8} className={d.mediar ? "dot-m" : "dot-s"} />)}
      </g>
      {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} className={d.mediar ? "dot-m" : "dot-s"} />)}
    </svg>
  );
}

// The archive as a pane: eight illustrated chapters; a chapter opens to its highlights and
// the rest of its work. Searching, or arriving from a company pane (?org=), shows a flat list.
export default function WorkArchive({ slot }) {
  const [role, setRole] = useState(roleFromUrl);
  const [chapterKey, setChapterKey] = useState("");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("weight");
  const chapter = CHAPTERS.find((c) => c.key === chapterKey);
  const flat = chapterKey === "all" || role !== "all" || query.trim() !== "";

  const open = (key) => {
    setChapterKey(key);
    document.querySelector("main.content")?.scrollTo({ top: 0 });
  };

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (chapter ? chapter.items : work)
      .filter((w) => role === "all" || w.role === role)
      .filter((w) => !q || `${w.bullet} ${w.paragraph} ${w.repo} ${w.number ?? ""}`.toLowerCase().includes(q))
      .sort(sort === "weight" ? byWeight : byDate);
  }, [chapter, role, query, sort]);

  const bar =
    slot &&
    createPortal(
      <div className="ar-bar">
        <SearchButton query={query} setQuery={setQuery} />
        <MoreMenu chapterKey={chapterKey} open={open} sort={sort} setSort={setSort} />
      </div>,
      slot,
    );

  if (chapter && !flat) {
    const top = [...chapter.items].sort(byWeight).slice(0, 3);
    const rest = shown.filter((w) => !top.includes(w));
    return (
      <div className="ar">
        {bar}
        <button type="button" className="ch-back" onClick={() => open("")}>‹ All chapters</button>
        <header className="ch-hero card">
          <Cover chapter={chapter} />
          <div className="ch-hero-text">
            <h2>{chapter.title}</h2>
            <p>{chapter.sub} · {tally(chapter.items)}</p>
          </div>
        </header>
        <h3 className="group-title">Highlights</h3>
        <ul className="ch-top">
          {top.map((w) => (
            <li key={w.id} className="card">
              <p className="ar-meta">{meta(w)}</p>
              <p className="ch-top-title">{w.bullet}</p>
              <a href={w.url} target="_blank" rel="noreferrer">View on GitHub ↗</a>
            </li>
          ))}
        </ul>
        {rest.length > 0 && (
          <>
            <h3 className="group-title">And {rest.length} more</h3>
            <Rows items={rest} />
          </>
        )}
      </div>
    );
  }

  if (flat) {
    return (
      <div className="ar">
        {bar}
        <button type="button" className="ch-back" onClick={() => { setQuery(""); setRole("all"); open(""); }}>‹ All chapters</button>
        <p className="ar-count">
          {shown.length} items{chapter && ` in ${chapter.title}`}
          {role !== "all" && (
            <button type="button" className="ar-chip" onClick={() => setRole("all")} aria-label={`Clear ${role} filter`}>
              <img src={ROLES.find(([key]) => key === role)[2]} alt="" />
              {ROLES.find(([key]) => key === role)[1]} <span aria-hidden="true">✕</span>
            </button>
          )}
        </p>
        <Rows items={shown} />
      </div>
    );
  }

  return (
    <div className="ar">
      {bar}
      <p className="pane-lede">
        Every PR I merged at screenpipe and Mediar, plus the commits I pushed directly: {work.length} pieces of
        work in eight chapters.
      </p>
      <p className="ch-legend">
        Each cover is drawn from its chapter: one dot per piece of work, <i className="dot-s" /> screenpipe,{" "}
        <i className="dot-m" /> Mediar, bigger dots for bigger changes.
      </p>
      <ul className="chapters">
        {CHAPTERS.map((c, i) => (
          <li key={c.key} className={i < 4 ? "ch-wide" : ""}>
            <button type="button" className="ch card" onClick={() => open(c.key)}>
              <Cover chapter={c} />
              <span className="ch-body">
                <span className="ch-title">{c.title}</span>
                <span className="ch-sub">{c.sub}</span>
                <span className="ch-count">{tally(c.items)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="ch-all" onClick={() => open("all")}>Browse all {work.length} as a list</button>
    </div>
  );
}

const meta = (w) => `${w.repo.split("/")[1]} ${w.kind === "pr" ? `#${w.number}` : "commit"} · ${fmt(w.date)}`;

function Rows({ items }) {
  return (
    <ol className="card list">
      {items.map((w) => (
        <li key={w.id}>
          <details className="ar-row">
            <summary>
              <span className="ar-title">{w.bullet}</span>
              <span className="ar-meta">{meta(w)} · {w.area}</span>
            </summary>
            <p>{w.paragraph}</p>
            <a href={w.url} target="_blank" rel="noreferrer">View on GitHub ↗</a>
          </details>
        </li>
      ))}
    </ol>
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

// The "⋯" menu holding sort order and a jump to each chapter.
function MoreMenu({ chapterKey, open: openChapter, sort, setSort }) {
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
        className={`tb-round${chapterKey ? " filtered" : ""}`}
        onClick={() => setOpen((o) => !o)}
        aria-label="Sort and chapters"
        aria-haspopup="menu"
        aria-expanded={open}
        title="Sort and chapters"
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
          <p className="menu-heading">Chapter</p>
          <Item on={!chapterKey} onClick={pick(openChapter, "")}>All chapters</Item>
          {CHAPTERS.map((c) => (
            <Item key={c.key} on={chapterKey === c.key} onClick={pick(openChapter, c.key)}>{c.title}</Item>
          ))}
        </div>
      )}
    </div>
  );
}
