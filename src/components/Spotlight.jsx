import { useEffect, useMemo, useRef, useState } from "react";
import { fmtMonth, highlights } from "../data";
import { work } from "../work";
import screenpipeLogo from "../assets/screenpipe.png";
import mediarLogo from "../assets/mediar.svg";

const logoFor = (role) => (role === "mediar" ? mediarLogo : screenpipeLogo);

// ⌘K search over sections, highlights and every piece of work, like Spotlight.
export default function Spotlight({ open, onClose, panes, go }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const input = useRef(null);
  const list = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setIndex(0);
      requestAnimationFrame(() => input.current?.focus());
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return panes.map((p) => ({ key: p.path, kind: "Section", title: p.label, img: p.img, icon: p.icon, run: () => go(p.path) }));
    const words = q.split(/\s+/);
    const hit = (text) => words.every((w) => text.toLowerCase().includes(w));
    const sections = panes
      .filter((p) => hit(p.label))
      .map((p) => ({ key: p.path, kind: "Section", title: p.label, img: p.img, icon: p.icon, run: () => go(p.path) }));
    const chapters = highlights
      .filter((h) => hit(`${h.title} ${h.bullet}`))
      .map((h) => ({ key: "h" + h.ids[0], kind: h.role === "mediar" ? "Mediar highlight" : "screenpipe highlight", title: h.title, img: logoFor(h.role), run: () => go("/" + h.role) }));
    const items = work
      .filter((w) => hit(`${w.bullet} ${w.paragraph} ${w.area} ${w.repo}`))
      .sort((a, b) => b.weight - a.weight || b.date.localeCompare(a.date))
      .slice(0, 40)
      .map((w) => ({
        key: w.id,
        kind: `${w.repo.split("/")[1]} ${w.kind === "pr" ? "#" + w.number : w.id.split("@")[1]} · ${fmtMonth(w.date)}`,
        title: w.bullet,
        img: logoFor(w.role),
        run: () => window.open(w.url, "_blank", "noreferrer"),
      }));
    return [...sections, ...chapters, ...items];
  }, [query, panes, go]);

  useEffect(() => setIndex(0), [query]);
  useEffect(() => {
    list.current?.children[index]?.scrollIntoView({ block: "nearest" });
  }, [index]);

  if (!open) return null;

  const choose = (r) => {
    onClose();
    r.run();
  };
  const onKey = (e) => {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[index]) choose(results[index]);
  };

  return (
    <div className="spot-backdrop" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="spot" role="dialog" aria-label="Search">
        <label className="spot-field">
          <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.6" /><path d="m10.4 10.4 3.4 3.4" /></svg>
          <input
            ref={input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKey}
            placeholder="Search my work: audio, Windows, crash, agents…"
            aria-label="Search my work"
            role="combobox"
            aria-expanded="true"
            aria-controls="spot-results"
          />
        </label>
        {results.length > 0 ? (
          <ul className="spot-results" id="spot-results" role="listbox" ref={list}>
            {results.map((r, i) => (
              <li
                key={r.key}
                role="option"
                aria-selected={i === index}
                className={i === index ? "on" : ""}
                onPointerMove={() => setIndex(i)}
                onClick={() => choose(r)}
              >
                <span className="spot-icon">{r.img ? <img src={r.img} alt="" /> : r.icon ?? <DocIcon />}</span>
                <span className="spot-text">
                  <span className="spot-title">{r.title}</span>
                  <span className="spot-kind">{r.kind}</span>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="spot-empty">No results for “{query}”</p>
        )}
      </div>
    </div>
  );
}

const DocIcon = () => (
  <svg viewBox="0 0 20 20" className="sf" aria-hidden="true">
    <path d="M6 3h5.5L15 6.5V17H6zM11 3v4h4M8.5 10.5h4M8.5 13.5h4" />
  </svg>
);
