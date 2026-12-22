import { useEffect, useRef, useState } from "react";
import { chapterData, fmtMonth as fmt, work } from "../data";
import ChapterArt from "./ChapterArt";

// Every piece of work, grouped into 8 areas ("chapters"), each with an illustrated cover.
// A company pane shows the chapters that hold its work; the first four take wide tiles.
const CHAPTERS = [
  { key: "os", title: "Three operating systems", sub: "macOS, Windows and Linux", hue: 215, areas: ["Platform: macOS", "Platform: Windows", "Platform: Linux"] },
  { key: "shipping", title: "Shipping", sub: "Releases, CI and docs", hue: 22, areas: ["Build, CI and releases", "Docs and DX"] },
  { key: "app", title: "The desktop app", sub: "Interface and everyday polish", hue: 265, areas: ["Desktop app and UI"] },
  { key: "audio", title: "Audio", sub: "Recording and audio devices", hue: 330, areas: ["Audio"] },
  { key: "terminator", title: "Automation and SDKs", sub: "Desktop automation, SDKs and typed bindings", hue: 188, areas: ["Automation engine", "Bindings and SDKs"] },
  { key: "hardening", title: "Hardening", sub: "Security, tests and performance", hue: 152, areas: ["Security and auth", "Testing", "Performance", "Other"] },
  { key: "agents", title: "AI agents", sub: "Chat and coding agents", hue: 38, areas: ["AI agents and chat"] },
  { key: "capture", title: "Seeing the screen", sub: "Screen capture and OCR", hue: 245, areas: ["Capture and OCR"] },
].map((c) => ({ ...c, items: work.filter((w) => c.areas.includes(w.area)) }));

const prs = (items) => items.filter((w) => w.kind === "pr").length;
const tally = (items) => `${prs(items)} PRs`;

// A company's work as illustrated chapter tiles; a tile opens that chapter in place.
export default function CompanyWork({ role }) {
  const [open, setOpen] = useState("");
  const chapters = CHAPTERS.map((c) => ({ ...c, items: c.items.filter((w) => w.role === role) }))
    .filter((c) => c.items.length)
    .sort((a, b) => prs(b.items) - prs(a.items));
  const chapter = chapters.find((c) => c.key === open);
  // 12-column bento: the biggest chapters get half-width tiles, the rest share the last row.
  const wide = chapters.length >= 8 ? 4 : 2;
  const rest = chapters.length - wide;
  const restSpan = rest > 0 && rest <= 4 ? 12 / rest : 3;
  const show = (key) => {
    setOpen(key);
    document.getElementById("work")?.scrollIntoView({ block: "start" });
  };

  return (
    <section className="group" id="work">
      {chapter ? (
        <>
          <button type="button" className="ch-back" onClick={() => show("")}>‹ All work</button>
          <ChapterPage chapter={chapter} role={role} />
        </>
      ) : (
        <>
          <h2 className="group-title">All work</h2>
          <ul className="chapters">
            {chapters.map((c, i) => (
              <li key={c.key} className={i < wide ? "ch-wide" : ""} style={{ gridColumn: `span ${i < wide ? 6 : restSpan}` }}>
                <button type="button" className="ch card" onClick={() => show(c.key)}>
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
        </>
      )}
    </section>
  );
}

const byIdMap = new Map(work.map((w) => [w.id, w]));
const ref = (w) => (w.kind === "pr" ? `#${w.number}` : "commit");
// Rows name the repo only when it isn't the company's main one, so "cpal #3" reads clearly.
const MAIN_REPOS = new Set(["screenpipe/screenpipe", "mediar-ai/terminator"]);
const rowRef = (w) => (MAIN_REPOS.has(w.repo) ? ref(w) : `${w.repo.split("/")[1]} ${ref(w)}`);

// Inside a chapter: a compact header, then themes that expand to short rows;
// a row opens a sheet with the full story.
function ChapterPage({ chapter, role }) {
  const [sheet, setSheet] = useState(null);
  // Themes span both companies; each page keeps only this company's work.
  const themes = chapterData[chapter.key].themes
    .map((t) => ({ ...t, items: t.ids.map((id) => byIdMap.get(id)).filter((w) => w.role === role) }))
    .filter((t) => t.items.length);
  return (
    <>
      <header className="cp-head">
        <h2>{chapter.title}</h2>
        <p className="cp-sub">{chapter.sub}</p>
      </header>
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
