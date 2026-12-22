import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { chapterData, fmtMonth as fmt, work } from "../data";
import screenpipeLogo from "../assets/screenpipe.png";
import mediarLogo from "../assets/mediar.svg";
import ChapterArt from "./ChapterArt";

const ROLES = [
  ["all", "All", null],
  ["screenpipe", "screenpipe", screenpipeLogo],
  ["mediar", "Mediar", mediarLogo],
];
const SORTS = [
  ["weight", "Highlights first"],
  ["date", "Newest first"],
];

// The archive's 15 fine-grained areas, grouped into 8 chapters, each with an illustrated cover (ChapterArt). Order: largest first,
// and the first four take the wide tiles on desktop.
const CHAPTERS = [
  { key: "os", title: "Three operating systems", sub: "macOS, Windows and Linux", hue: 215, areas: ["Platform: macOS", "Platform: Windows", "Platform: Linux"] },
  { key: "shipping", title: "Shipping", sub: "Releases, CI and docs", hue: 22, areas: ["Build, CI and releases", "Docs and DX"] },
  { key: "app", title: "The desktop app", sub: "Interface and everyday polish", hue: 265, areas: ["Desktop app and UI"] },
  { key: "audio", title: "Audio", sub: "Recording and audio devices", hue: 330, areas: ["Audio"] },
  { key: "terminator", title: "Terminator", sub: "The automation engine and its SDKs", hue: 188, areas: ["Automation engine", "Bindings and SDKs"] },
  { key: "hardening", title: "Hardening", sub: "Security, tests and performance", hue: 152, areas: ["Security and auth", "Testing", "Performance", "Other"] },
  { key: "agents", title: "AI agents", sub: "Chat and coding agents", hue: 38, areas: ["AI agents and chat"] },
  { key: "capture", title: "Seeing the screen", sub: "Screen capture and OCR", hue: 245, areas: ["Capture and OCR"] },
].map((c) => ({ ...c, items: work.filter((w) => c.areas.includes(w.area)) }));

const byWeight = (a, b) => b.weight - a.weight || b.date.localeCompare(a.date);
const byDate = (a, b) => b.date.localeCompare(a.date);
const tally = (items) => `${items.filter((w) => w.kind === "pr").length} PRs`;

const roleFromUrl = () => {
  const org = new URLSearchParams(window.location.search).get("org");
  return ROLES.some(([key]) => key === org) ? org : "all";
};

// The archive as a pane: eight illustrated chapters; a chapter opens to its highlights and
// the rest of its work. Searching, or arriving from a company pane (?org=), shows a flat list.
export default function WorkArchive({ slot }) {
  const [role, setRole] = useState(roleFromUrl);
  const [chapterKey, setChapterKey] = useState("");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("weight");
  const chapter = CHAPTERS.find((c) => c.key === chapterKey);
  const flat = role !== "all" || query.trim() !== "";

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
    return (
      <div className="ar">
        {bar}
        <button type="button" className="ch-back" onClick={() => open("")}>‹ All chapters</button>
        <ChapterPage chapter={chapter} />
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
        Everything I shipped at screenpipe and Mediar, in eight chapters.
      </p>
      <ul className="chapters">
        {CHAPTERS.map((c, i) => (
          <li key={c.key} className={i < 4 ? "ch-wide" : ""}>
            <button type="button" className="ch card" onClick={() => open(c.key)}>
              <ChapterArt chapter={c} />
              <span className="ch-body">
                <span className="ch-title">{c.title}</span>
                <span className="ch-sub">{c.sub}</span>
                <span className="ch-count">{tally(c.items)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const byIdMap = new Map(work.map((w) => [w.id, w]));
const ref = (w) => (w.kind === "pr" ? `#${w.number}` : "commit");
// Rows name the repo only when it isn't the company's main one, so "cpal #3" reads clearly.
const MAIN_REPOS = new Set(["screenpipe/screenpipe", "mediar-ai/terminator"]);
const rowRef = (w) => (MAIN_REPOS.has(w.repo) ? ref(w) : `${w.repo.split("/")[1]} ${ref(w)}`);
const span = (items) => {
  const dates = items.map((w) => w.date).sort();
  const [first, last] = [fmt(dates[0]), fmt(dates[dates.length - 1])];
  return first === last ? first : `${first} – ${last}`;
};

// Inside a chapter: a compact header, impact numbers, then themes that expand to short
// rows; a row opens a sheet with the full story. Chapters without curated themes yet
// fall back to a single theme holding everything, newest first.
function ChapterPage({ chapter }) {
  const [sheet, setSheet] = useState(null);
  const curated = chapterData[chapter.key];
  const themes = curated?.themes.map((t) => ({ ...t, items: t.ids.map((id) => byIdMap.get(id)) })) ?? [
    { title: "Everything in this chapter", line: chapter.sub, items: [...chapter.items].sort(byDate) },
  ];
  const prs = chapter.items.filter((w) => w.kind === "pr").length;
  const roles = ROLES.filter(([key]) => chapter.items.some((w) => w.role === key));
  return (
    <>
      <header className="cp-head">
        <h2>{chapter.title}</h2>
        <p className="cp-sub">{chapter.sub}</p>
        <p className="cp-stats">
          <span><strong>{prs}</strong> PRs</span>
          {roles.map(([key, name, logo]) => (
            <span key={key}><img src={logo} alt="" />{name}</span>
          ))}
          <span>{span(chapter.items)}</span>
        </p>
      </header>
      {curated?.impacts && (
        <ul className="cp-impacts">
          {curated.impacts.map((m) => {
            const w = byIdMap.get(m.id);
            return (
              <li key={m.id} className="card">
                <button type="button" onClick={() => setSheet(w)}>
                  <span className="cp-value">{m.value}</span>
                  <span className="cp-label">{m.label}</span>
                  <span className="cp-ref">{w.repo.split("/")[1]} {ref(w)}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <section className="group">
        <h3 className="group-title">Themes</h3>
        <div className="card list">
          {themes.map((t, i) => (
            <details className="chapter" key={t.title} open={i === 0 && themes.length === 1}>
              <summary>
                <span className="chapter-head">
                  <strong>{t.title}</strong>
                  <span className="chapter-count">{t.items.length}</span>
                </span>
                <span className="chapter-lede">{t.line}</span>
              </summary>
              <ul className="cp-rows">
                {t.items.map((w) => (
                  <li key={w.id}>
                    <button type="button" onClick={() => setSheet(w)}>
                      <span className="cp-row-title">{w.short}</span>
                      <span className="cp-row-meta">{rowRef(w)} · {fmt(w.date)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </section>
      <Sheet item={sheet} onClose={() => setSheet(null)} />
    </>
  );
}

// A macOS-style sheet for one piece of work, on the native <dialog> (Esc and focus handled by the browser).
function Sheet({ item, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    if (item) dialog.current.showModal();
    else if (dialog.current.open) dialog.current.close();
  }, [item]);
  return (
    <dialog ref={dialog} className="sheet" onClose={onClose} onClick={(e) => e.target === dialog.current && onClose()}>
      {item && (
        <div className="sheet-body">
          <p className="sheet-meta">{item.repo.split("/")[1]} {ref(item)} · {fmt(item.date)} · {item.area}</p>
          <h2>{item.short}</h2>
          <p className="sheet-bullet">{item.bullet}</p>
          <p>{item.paragraph}</p>
          <div className="sheet-actions">
            <button type="button" className="tb-pill" onClick={onClose}>Done</button>
            <a className="tb-pill tb-pill-accent" href={item.url} target="_blank" rel="noreferrer">View on GitHub ↗</a>
          </div>
        </div>
      )}
    </dialog>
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
