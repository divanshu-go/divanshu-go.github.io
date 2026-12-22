import { useEffect, useRef, useState } from "react";
import portrait from "../assets/divanshu-grover.jpg";
import mediar from "../assets/mediar.svg";
import githubIcon from "../assets/github.svg";
import mailIcon from "../assets/mail.svg";
import contactsIcon from "../assets/contacts.svg";
import screenpipe from "../assets/screenpipe.png";
import algora from "../assets/algora.png";
import { work } from "../data";
import { Company, EMAIL, OpenSource, Overview, Recognition } from "./Panes";
import WorkArchive from "./WorkArchive";
import Spotlight from "./Spotlight";
import "../desktop.css";

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

const Icon = ({ d }) => (
  <svg className="sf" viewBox="0 0 20 20" aria-hidden="true">
    <path d={d} />
  </svg>
);
const ICONS = {
  person: "M10 10a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4ZM4 16.4c.6-3 3-4.6 6-4.6s5.4 1.6 6 4.6",
  archive: "M3.5 5h13v3h-13zM4.5 8v8h11V8M8 11h4",
  star: "m10 3 2.1 4.4 4.8.6-3.5 3.3.9 4.7L10 13.7 5.7 16l.9-4.7L3.1 8l4.8-.6Z",
  branch: "M6 4v12M6 9c0 2 1.5 3 3.5 3H12M14 6.5a2 2 0 1 0 0-.1M6 4a1.6 1.6 0 1 0 0 .1",
  doc: "M5.5 3h6l3 3v11h-9zM11.5 3v3h3M8 10h4.5M8 13h4.5",
};

export const PANES = [
  { path: "/", label: "Overview", short: "Home", section: "Divanshu", icon: <Icon d={ICONS.person} /> },
  { path: "/screenpipe", label: "screenpipe", short: "Screen", section: "Experience", img: screenpipe },
  { path: "/mediar", label: "Mediar", section: "Experience", img: mediar },
  { path: "/work", label: "All work", short: "Archive", section: "Experience", icon: <Icon d={ICONS.archive} />, badge: work.length },
  { path: "/recognition", label: "Recognition", short: "Funding", section: "Open source", img: algora },
  // On phones this pane shares the Archive tab; a switcher at the top of both panes moves between them.
  { path: "/open-source", label: "Elsewhere", short: "OSS", section: "Open source", icon: <Icon d={ICONS.branch} />, phoneTab: "/work" },
];
const TITLES = {
  "/": "Divanshu Grover",
  "/screenpipe": "screenpipe",
  "/mediar": "Mediar",
  "/work": "All work",
  "/recognition": "Recognition",
  "/open-source": "Open source elsewhere",
};

// Panes folded into another tab on phones: pane path -> tab path, and the panes sharing that tab.
const PHONE_TAB = Object.fromEntries(PANES.filter((p) => p.phoneTab).map((p) => [p.path, p.phoneTab]));
const PHONE_GROUP = PANES.filter((p) => Object.values(PHONE_TAB).includes(p.path) || PHONE_TAB[p.path]).map((p) => p.path);

const currentPath = () => {
  if (window.location.hash === "#/work") return "/work";
  const p = window.location.pathname.slice(base.length).replace(/\/+$/, "") || "/";
  return TITLES[p] ? p : "/";
};

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  return (
    <span>
      {now.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
      {"  "}
      {now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
    </span>
  );
}

function Dock({ go, path }) {
  const ref = useRef(null);
  // Magnify icons near the pointer, as the macOS Dock does.
  const onMove = (e) => {
    for (const el of ref.current.querySelectorAll(".dock-item")) {
      const r = el.getBoundingClientRect();
      const d = Math.abs(e.clientX - (r.left + r.width / 2));
      el.style.setProperty("--s", String(1 + 0.45 * Math.max(0, 1 - d / 140)));
    }
  };
  const onLeave = () => ref.current.querySelectorAll(".dock-item").forEach((el) => el.style.setProperty("--s", "1"));
  const items = [
    { label: "Overview", img: portrait, action: () => go("/"), on: path === "/" },
    { label: "screenpipe", img: screenpipe, action: () => go("/screenpipe"), on: path === "/screenpipe" },
    { label: "Mediar", img: mediar, action: () => go("/mediar"), on: path === "/mediar" },
    { label: "Recognition", img: algora, action: () => go("/recognition"), on: path === "/recognition" },
    { sep: true },
    { label: "Resume", img: contactsIcon, href: base + "/resume" },
    { label: "Email", img: mailIcon, href: `mailto:${EMAIL}` },
    { label: "GitHub", img: githubIcon, href: "https://github.com/divanshu-go" },
  ];
  return (
    <nav className="dock glass" ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} aria-label="Dock">
      {items.map((it, i) =>
        it.sep ? (
          <span key={i} className="dock-sep" />
        ) : it.href ? (
          <a key={it.label} className="dock-item" href={it.href} target={it.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={it.label}>
            <img src={it.img} alt="" />
            <span className="dock-tip">{it.label}</span>
          </a>
        ) : (
          <button key={it.label} type="button" className={`dock-item${it.on ? " running" : ""}`} onClick={it.action} aria-label={it.label}>
            <img src={it.img} alt="" className={it.round ? "round" : ""} />
            <span className="dock-tip">{it.label}</span>
          </button>
        ),
      )}
    </nav>
  );
}

export default function Desktop() {
  // Panes portal their own toolbar actions into this slot.
  const [slot, setSlot] = useState(null);
  const [path, setPath] = useState(currentPath);
  const [sidebar, setSidebar] = useState(true);
  const [spot, setSpot] = useState(false);
  const content = useRef(null);

  const go = (to) => {
    if (to === "/resume") {
      window.location.href = base + "/resume";
      return;
    }
    window.history.pushState(null, "", base + (to === "/" ? "/" : to));
    setPath(currentPath());
    content.current?.scrollTo({ top: 0 });
  };

  useEffect(() => {
    if (window.location.hash === "#/work") window.history.replaceState(null, "", base + "/work");
    const onPop = () => setPath(currentPath());
    window.addEventListener("popstate", onPop);
    // ⌘1–⌘6 switch panes, ⌘\ toggles the sidebar.
    const onKey = (e) => {
      if (!(e.metaKey || e.ctrlKey)) return;
      if (e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSpot((o) => !o);
        return;
      }
      const n = Number(e.key);
      if (n >= 1 && n <= PANES.length) {
        e.preventDefault();
        go(PANES[n - 1].path);
      } else if (e.key === "\\") {
        e.preventDefault();
        setSidebar((s) => !s);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.title = path === "/" ? "Divanshu Grover · Software Engineer" : `${TITLES[path]} · Divanshu Grover`;
  }, [path]);

  const sections = [...new Set(PANES.map((p) => p.section))];
  const pane =
    path === "/screenpipe" ? <Company role="screenpipe" go={go} slot={slot} />
    : path === "/mediar" ? <Company role="mediar" go={go} slot={slot} />
    : path === "/work" ? <WorkArchive key={window.location.search} slot={slot} />
    : path === "/recognition" ? <Recognition />
    : path === "/open-source" ? <OpenSource />
    : <Overview go={go} slot={slot} />;

  return (
    <div className="desktop">
      <header className="menubar">
        <span className="menubar-mark" aria-hidden="true">DG</span>
        <strong>Divanshu</strong>
        <button type="button" onClick={() => go("/screenpipe")}>Experience</button>
        <button type="button" onClick={() => go("/work")}>Archive</button>
        <button type="button" onClick={() => go("/recognition")}>Open Source</button>
        <a href={base + "/resume"}>Resume</a>
        <span className="menubar-right">
          <button type="button" className="menubar-search" onClick={() => setSpot(true)} aria-label="Search (⌘K)" title="Search (⌘K)">
            <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.6" /><path d="m10.4 10.4 3.4 3.4" /></svg>
          </button>
          <a href={`mailto:${EMAIL}`}>Available for work</a>
          <Clock />
        </span>
      </header>

      <div className={`window${sidebar ? "" : " no-sidebar"}`} role="application" aria-label="Divanshu Grover portfolio">
        <aside className="sidebar glass" aria-label="Sections">
          <div className="traffic" aria-hidden="true">
            <i /><i /><i />
          </div>
          {sections.map((s) => (
            <div key={s} className="side-group">
              <p className="side-heading">{s}</p>
              {PANES.filter((p) => p.section === s).map((p) => (
                <button
                  key={p.path}
                  type="button"
                  className={`side-item${path === p.path ? " on" : ""}${p.phoneTab ? " phone-hidden" : ""}${PHONE_TAB[path] === p.path ? " phone-on" : ""}`}
                  onClick={() => go(p.path)}
                  aria-current={path === p.path ? "page" : undefined}
                >
                  {p.img ? <img src={p.img} alt="" /> : p.icon}
                  <span className="side-label">{p.label}</span>
                  <span className="side-short">{p.short ?? p.label}</span>
                  {p.badge && <span className="side-badge">{p.badge}</span>}
                </button>
              ))}
            </div>
          ))}
          <a className="side-item side-resume" href={base + "/resume"}>
            <Icon d={ICONS.doc} />
            <span>Resume</span>
          </a>
        </aside>

        <main className="content" ref={content}>
          <div className="toolbar glass">
            {!sidebar && (
              <div className="traffic" aria-hidden="true">
                <i /><i /><i />
              </div>
            )}
            <button type="button" className="tb-btn" onClick={() => setSidebar((s) => !s)} aria-label="Toggle sidebar" title="Toggle sidebar (⌘\)">
              <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="4" width="15" height="12" rx="2.5" /><path d="M8 4v12" /></svg>
            </button>
            <button type="button" className="tb-btn" onClick={() => window.history.back()} aria-label="Back">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12 4.5-5.5 5.5 5.5 5.5" /></svg>
            </button>
            <h1 className="tb-title">{TITLES[path]}</h1>
            <div className="tb-actions" ref={setSlot} />
          </div>
          <div className="pane" key={path}>
            {PHONE_GROUP.includes(path) && (
              <div className="segmented phone-switch" role="tablist" aria-label="Work">
                {PHONE_GROUP.map((to) => (
                  <button key={to} type="button" role="tab" aria-selected={path === to} className={path === to ? "on" : ""} onClick={() => go(to)}>
                    {PANES.find((p) => p.path === to).label}
                  </button>
                ))}
              </div>
            )}
            {pane}
          </div>
        </main>
      </div>

      <Dock go={go} path={path} />
      <Spotlight open={spot} onClose={() => setSpot(false)} panes={PANES} go={go} />
    </div>
  );
}
