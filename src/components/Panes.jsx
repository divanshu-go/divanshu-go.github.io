import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import { AnimatePresence, LazyMotion, m, MotionConfig } from "motion/react";
// Content panes shown inside the desktop window.
import portrait from "../assets/divanshu-grover.jpg";
import algora from "../assets/algora.png";
import sponsors from "../assets/github-sponsors.png";
import louis from "../assets/louis-beaumont.png";
import mediar from "../assets/mediar.svg";
import screenpipe from "../assets/screenpipe.png";
import ferris from "../assets/ferris.svg";
import indiaFlag from "../assets/flag-india.svg";
import appleIcon from "../assets/icon-apple.svg";
import windowsIcon from "../assets/icon-windows.svg";
import linuxIcon from "../assets/icon-linux.svg";
import yc from "../assets/yc.svg";
import calIcon from "../assets/cal.png";
import featAgents from "../assets/feat-agents.webp";
import featPermissions from "../assets/feat-permissions.webp";
import featSidebar from "../assets/feat-sidebar.webp";
import featTray from "../assets/feat-tray.webp";
import featTerminator from "../assets/feat-terminator.webp";
import nushell from "../assets/nushell.png";
import spaceAndTime from "../assets/spaceandtimefdn.png";
import tscircuit from "../assets/tscircuit.png";
import tauri from "../assets/org-tauri-apps.png";
import kubernetes from "../assets/org-kubernetes.png";
import cxlinux from "../assets/org-cxlinux-ai.png";
import caravan from "../assets/org-caravan-bitcoin.png";
import cidre from "../assets/org-yury.png";
import keygate from "../assets/org-tabloy.png";
import { elsewhere, elsewhereCount } from "../data";

// Stars on each project's most-starred GitHub repo (Dec 2026); breaks ties when sorting by PRs.

const LOGOS = {
  nushell, spaceandtimefdn: spaceAndTime, tscircuit,
  "org-tauri-apps": tauri, "org-kubernetes": kubernetes, "org-cxlinux-ai": cxlinux,
  "org-caravan-bitcoin": caravan, "org-yury": cidre, "org-tabloy": keygate,
};

export const ALGORA = { amount: 4617, bounties: 56 };
// GitHub Sponsors export: 16 settled one-time payments from Louis Beaumont, Dec 2025 – Aug 2026.
export const SPONSORS = { amount: 10050, count: 16 };
export const EMAIL = "divanshugrover2009@gmail.com";
const money = (n) => "$" + n.toLocaleString("en-US");

export const COMPANIES = {
  screenpipe: {
    name: "screenpipe",
    logo: screenpipe,
    yc: true,
    url: "https://github.com/screenpipe/screenpipe",
    title: "Software Engineer",
    when: "Mar 2026 – Sep 2026",
    where: "San Francisco, CA (Remote)",
    intro:
      "screenpipe records a person's screen and audio locally and turns it into context that AI agents can use. I started as an open-source contributor in late 2024, earning Algora bounties on the project, and joined the team as it went through Y Combinator's Summer 2026 batch. My work ran from the Rust capture engine to the macOS app, the chat that hosts coding agents, and the release pipeline.",
  },
  mediar: {
    name: "Mediar, Inc.",
    logo: mediar,
    url: "https://github.com/mediar-ai",
    title: "Open Source Developer",
    when: "Jan 2025 – Feb 2026",
    where: "San Francisco, CA (Remote)",
    intro:
      "Mediar builds Terminator, an open-source Rust engine for automating desktop apps, and the Mediar app on top of it. I took Terminator beyond Windows and beyond Rust: to Linux, to Windows on ARM, and to JavaScript and Python developers through official SDKs.",
  },
};

// Three standout pieces of work, each shown with the screenshot from its pull request.
const FEATURED = [
  {
    wide: true, shot: featPermissions, org: "screenpipe", logo: screenpipe, url: "https://github.com/screenpipe/screenpipe/pull/3898",
    title: "Drag-to-grant macOS permissions",
    text: "Instead of sending people into System Settings to hunt for a toggle, screenpipe shows a floating panel with its icon to drag straight into the list, and holds back capture until access is granted.",
  },
  {
    wide: true, shot: featSidebar, org: "screenpipe", logo: screenpipe, url: "https://github.com/screenpipe/screenpipe/pull/2593",
    title: "A translucent macOS sidebar",
    text: "Native window vibrancy gives screenpipe's sidebar the frosted-glass look of a Mac app, synced with light, dark and automatic appearance.",
  },
  {
    shot: featAgents, org: "screenpipe", logo: screenpipe, url: "https://github.com/screenpipe/screenpipe/pull/5921",
    title: "Coding agents inside screenpipe",
    text: "Claude Code, Codex, Cursor and Copilot running in screenpipe chat over the Agent Client Protocol, streaming live output with the user's screen and audio as context.",
  },
  {
    shot: featTray, org: "screenpipe", logo: screenpipe, url: "https://github.com/screenpipe/screenpipe/pull/4950",
    title: "Live monitor previews in the menu bar",
    text: "Each display in screenpipe's macOS menu shows a live thumbnail of what is being recorded, with a per-monitor pause right next to it.",
  },
  {
    shot: featTerminator, org: "Mediar", logo: mediar, url: "https://github.com/mediar-ai/terminator/pull/69",
    title: "Terminator on Linux, from Python and Node.js",
    text: "The Rust automation engine running on a Linux desktop and driven from the Node.js and Python SDKs I wrote, listing every running app.",
  },
];

// On phones the list becomes a swipeable carousel (CSS scroll snap); the dots track and jump between cards.
// `bare` drops the section heading (the phone home page labels it itself).
function Featured({ bare = false }) {
  const list = useRef(null);
  const [active, setActive] = useState(0);
  const cards = () => [...list.current.children];
  const onScroll = () => {
    const el = list.current;
    const mid = el.scrollLeft + el.clientWidth / 2;
    const i = cards().findIndex((c) => c.offsetLeft + c.offsetWidth > mid);
    setActive(i < 0 ? FEATURED.length - 1 : i);
  };
  const show = (i) => cards()[i].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  return (
    <section className={bare ? "feat-section" : "group"}>
      {!bare && <h2 className="group-title">Featured work</h2>}
      <ul className="featured" ref={list} onScroll={onScroll}>
        {FEATURED.map((f) => (
          <li key={f.url} className={f.wide ? "feat-wide" : ""}>
            <a className="feat card" href={f.url} target="_blank" rel="noreferrer">
              <span className="feat-shot"><img src={f.shot} alt={f.title} loading="lazy" /></span>
              <span className="feat-body">
                <span className="feat-org"><img src={f.logo} alt="" />{f.org}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <span className="feat-cta">See the PR ↗</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="feat-dots">
        {FEATURED.map((f, i) => (
          <button key={f.url} type="button" className={i === active ? "on" : ""} onClick={() => show(i)}
            aria-label={`Show ${f.title}`} aria-current={i === active ? "true" : undefined} />
        ))}
      </div>
    </section>
  );
}

// A link that either switches pane or opens an external page.
function Go({ to, go, className, children, label }) {
  return to.startsWith("http") ? (
    <a className={className} href={to} target="_blank" rel="noreferrer" aria-label={label}>{children}</a>
  ) : (
    <button type="button" className={className} onClick={() => go(to)} aria-label={label}>{children}</button>
  );
}

// A word with its logo in front, for the phone intro. `mask` tints a one-colour icon with the
// text colour (so it works in dark mode); `rust` gives the word Rust's crab orange.
function Tag({ img, mask, rust = false, flag = false, round = false, children }) {
  return (
    <span className={`tag${rust ? " tag-rust" : ""}${flag ? " tag-flag" : ""}${round ? " tag-round" : ""}`}>
      {img && <img src={img} alt="" />}
      {mask && <span className="tag-mask" style={{ "--icon": `url("${mask}")` }} aria-hidden="true" />}
      {children}
    </span>
  );
}

// Work feed on wider screens: one column of big, looping clips with a two-line caption.
const media = (f) => import.meta.env.BASE_URL + "work/" + f;
const FEED = [
  {
    title: "Drag-to-grant macOS permissions", by: "screenpipe ∙ 2026", org: "screenpipe", logo: screenpipe, video: "permissions", tint: "#ff7a45", ratio: "4 / 3",
    url: "https://github.com/screenpipe/screenpipe/pull/3898",
    text: "Instead of sending people into System Settings to hunt for a toggle, screenpipe shows a floating panel with its icon to drag straight into the list, and holds back capture until access is granted.",
  },
  {
    title: "A translucent macOS sidebar", by: "screenpipe ∙ 2026", org: "screenpipe", logo: screenpipe, video: "sidebar", tint: "#6f9bff", ratio: "1 / 1",
    url: "https://github.com/screenpipe/screenpipe/pull/2593",
    text: "Native window vibrancy gives screenpipe's sidebar the frosted-glass look of a Mac app. It picks up the colour of whatever wallpaper is behind it and follows light, dark and automatic appearance.",
  },
  {
    title: "Coding agents inside screenpipe", by: "screenpipe ∙ 2026", org: "screenpipe", logo: screenpipe, video: "agents", tint: "#b07bff", ratio: "4 / 3",
    url: "https://github.com/screenpipe/screenpipe/pull/5921",
    text: "Claude Code, Codex, Cursor and Copilot running in screenpipe chat over the Agent Client Protocol, streaming live output with the user's screen and audio as context.",
  },
  {
    title: "Live monitor previews in the menu bar", by: "screenpipe ∙ 2026", org: "screenpipe", logo: screenpipe, video: "tray", tint: "#3fd6a0", ratio: "1200 / 1086",
    url: "https://github.com/screenpipe/screenpipe/pull/4950",
    text: "Each display in screenpipe's macOS menu shows a live thumbnail of what is being recorded, with a per-monitor pause right next to it.",
  },
  {
    title: "Terminator on Linux", by: "Mediar ∙ 2025", org: "Mediar", logo: mediar, video: "terminator", tint: "#ffc247", ratio: "16 / 9",
    url: "https://github.com/mediar-ai/terminator/pull/69",
    text: "The Rust automation engine running on a Linux desktop and driven from the Node.js and Python SDKs I wrote, listing every running app.",
  },
];

// A tiny blurred preview of each clip (about 1 KB, inlined into the page by Vite), painted
// behind the video so a clip box is never black while its poster downloads.
const PREVIEW = Object.fromEntries(
  Object.entries(import.meta.glob("../assets/lqip/*.jpg", { eager: true, import: "default" }))
    .map(([path, url]) => [path.match(/([^/]+)\.jpg$/)[1], url]),
);
const previewOf = (f) => (f.video ? { "--preview": `url(${PREVIEW[f.video]})` } : undefined);

// Rough notch widths for the prerendered page, before the labels are measured.
const CUT_GUESS = { screenpipe: "112px", Mediar: "88px" };

function FeedMedia({ f, big = false }) {
  if (!f.video) return <img className="feed-media" style={{ aspectRatio: f.ratio }} src={f.img} alt={big ? "" : f.title} loading={big ? "eager" : "lazy"} />;
  return <Clip f={f} big={big} />;
}

// Card clips show their poster and download nothing else until they scroll into view,
// then play while visible. The open card plays straight away.
function Clip({ f, big }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    v.muted = true; // the attribute alone isn't enough after hydration, and browsers only autoplay muted video
    if (big || !("IntersectionObserver" in window)) return void v.play().catch(() => {});
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { rootMargin: "200px 0px" });
    io.observe(v);
    return () => io.disconnect();
  }, [big]);
  return (
    <video
      ref={ref}
      className="feed-media"
      style={{ aspectRatio: f.ratio }}
      src={media(f.video + ".mp4")}
      poster={media(f.video + ".webp")}
      aria-label={big ? undefined : f.title}
      muted
      loop
      playsInline
      preload={big ? "auto" : "none"}
    />
  );
}

// Swaps state inside a view transition when the browser has one, so the clicked
// clip morphs into the open card and back. Otherwise it just swaps.
// `after` runs once the new state is in the DOM, before the transition captures it.
// `kind` (feed-opening or feed-closing) is set on <html> while the transition runs, so the
// CSS can move a single picture instead of crossfading two (see ::view-transition-*).
const morph = (update, after, kind) => {
  const run = () => { flushSync(update); after?.(); };
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return run();
  const root = document.documentElement;
  root.classList.add(kind);
  document.startViewTransition(run).finished.finally(() => root.classList.remove(kind));
};

// Handing a clip from the card to the open card (or back) swaps one <video> for another,
// which would flash the poster (another moment of the clip) or black while the new one
// loads and seeks. So: grab the frame on screen, lay it over the incoming video, seek that
// video to the same moment, and fade the frame out once the video can show it.
function grab(video) {
  if (!video || video.readyState < 2) return null;
  const c = document.createElement("canvas");
  c.className = "feed-still";
  c.width = video.videoWidth;
  c.height = video.videoHeight;
  c.getContext("2d").drawImage(video, 0, 0);
  return { canvas: c, time: video.currentTime };
}
function place(frame, still) {
  const video = frame?.querySelector("video");
  if (!video || !still) return;
  frame.append(still.canvas);
  let done = false;
  const reveal = () => {
    if (done) return;
    done = true;
    still.canvas.classList.add("gone");
    setTimeout(() => still.canvas.remove(), 300);
  };
  const seek = () => {
    video.addEventListener("seeked", reveal, { once: true });
    video.currentTime = still.time;
  };
  if (video.readyState >= 1) seek();
  else video.addEventListener("loadedmetadata", seek, { once: true });
  setTimeout(reveal, 2500); // never leave a frozen frame behind on a slow connection
}

function Feed() {
  const [open, setOpen] = useState(null);
  // The item that owns the shared transition names: the open one, or the one just closed.
  const [last, setLast] = useState(null);
  const closeBtn = useRef(null);
  const grid = useRef(null);

  const cardFrame = (i) => grid.current?.querySelectorAll(".featured .feed-frame")[i];
  const openFrame = () => document.querySelector(".feed-card .feed-frame");
  const ownerFrame = () => grid.current?.querySelector(".featured .feed-morph .feed-frame"); // the card that was opened
  const show = (i, e) => {
    e.preventDefault();
    const still = grab(cardFrame(i)?.querySelector("video"));
    setLast(i);
    morph(() => setOpen(i), () => place(openFrame(), still), "feed-opening");
  };
  const hide = () => {
    const still = grab(openFrame()?.querySelector("video"));
    morph(() => setOpen(null), () => place(ownerFrame(), still), "feed-closing");
  };

  useEffect(() => {
    if (open === null) return;
    closeBtn.current?.focus();
    const scroller = document.querySelector(".site");
    if (scroller) scroller.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && hide();
    window.addEventListener("keydown", onKey);
    return () => {
      if (scroller) scroller.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // The spotlight: every clip is greyscale except around the pointer, which can sit over
  // several clips at once, so each one gets the pointer in its own coordinates.
  const spot = (e) => {
    for (const shot of e.currentTarget.querySelectorAll(".feat-shot")) {
      const r = shot.getBoundingClientRect(), k = shot.offsetWidth / r.width; // undo the grow-in scale
      shot.style.setProperty("--x", (e.clientX - r.left) * k + "px");
      shot.style.setProperty("--y", (e.clientY - r.top) * k + "px");
    }
  };
  const unspot = (e) => {
    for (const shot of e.currentTarget.querySelectorAll(".feat-shot")) shot.style.removeProperty("--y");
  };

  // Each company label sits in a notch cut out of its clip (see .feed-clip); size the notch
  // to the label. CUT_GUESS covers the prerendered page until this runs.
  useLayoutEffect(() => {
    const fit = () => grid.current.querySelectorAll(".feed-clip").forEach((c) => {
      c.style.setProperty("--cw", c.querySelector(".feed-cut").offsetWidth + "px");
    });
    fit();
    document.fonts?.ready.then(fit);
  }, []);

  const f = open === null ? null : FEED[open];
  return (
    <>
      <div className="feed chroma" ref={grid} onPointerMove={spot} onPointerLeave={unspot}>
      <ul className="featured">
        {FEED.map((item, i) => (
          <li key={item.title} className={`${i < 2 ? "feat-wide" : ""}${i === last && open === null ? " feed-morph" : ""}`} style={{ "--tint": item.tint }}>
            <a className="feat card" href={item.url} onClick={(e) => show(i, e)} aria-haspopup="dialog">
              <span className="feed-clip" style={{ "--cw": CUT_GUESS[item.org] }}>
                <span className="feat-shot feed-frame" style={previewOf(item)}><FeedMedia f={item} /></span>
                <span className="feed-cut"><img src={item.logo} alt="" />{item.org}</span>
              </span>
              <span className="feat-body">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </span>
            </a>
          </li>
        ))}
      </ul>
      </div>
      {f && createPortal(
        <div className="feed-open" role="dialog" aria-modal="true" aria-label={f.title} onClick={(e) => e.target === e.currentTarget && hide()}>
          <article className="feed-card feed-morph" style={{ "--r": f.ratio }}>
            <span className="feed-frame" style={previewOf(f)}><FeedMedia f={f} big /></span>
            <div className="feed-card-body">
              <div>
                <h3 className="feed-title">{f.title}</h3>
                <p className="feed-by">{f.by}</p>
              </div>
              <a className="feed-cta" href={f.url} target="_blank" rel="noreferrer">See the PR ↗</a>
            </div>
            <p className="feed-card-text">{f.text}</p>
            <button type="button" className="feed-close" ref={closeBtn} onClick={hide} aria-label="Close">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
            </button>
          </article>
        </div>,
        document.body,
      )}
    </>
  );
}

// The home page: a short intro, then plain lists with a pill on the right.
// Phone and Site both show it.
// Motion's layout features load after the page, since they only matter once the pointer moves.
const motionFeatures = () => import("../motion-features").then((r) => r.default);

// Experience and funding rows. On the site a soft highlight glides from row to row under the
// pointer (or keyboard focus) and the dollar totals count up the first time they scroll into
// view. Phones keep the plain list.
function Rows({ id, items, go, site }) {
  const [hot, setHot] = useState(null);
  const on = (i) => (site ? () => setHot(i) : undefined);
  const list = (
    <ul className="ph-list" onPointerLeave={on(null)} onBlur={on(null)}>
      {items.map((r, i) => (
        <li key={r.title} onPointerEnter={on(i)} onFocus={on(i)}>
          {site && (
            <AnimatePresence>
              {hot === i && (
                <m.span
                  className="ph-glow"
                  layoutId={id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  transition={{ type: "spring", stiffness: 560, damping: 44, mass: 0.8 }}
                />
              )}
            </AnimatePresence>
          )}
          <Go to={r.to} go={go} className="ph-row">
            <span className="ph-row-text">
              <span className="ph-row-title">{r.title}</span>
              {r.sub && <span className="ph-row-sub">{r.sub}</span>}
            </span>
            {site && r.amount ? <Count className="ph-pill" to={r.amount} /> : <span className="ph-pill">{r.pill}</span>}
          </Go>
        </li>
      ))}
    </ul>
  );
  return site ? <LazyMotion features={motionFeatures} strict><MotionConfig reducedMotion="user">{list}</MotionConfig></LazyMotion> : list;
}

// A dollar total that counts up once it scrolls into view. The prerendered page shows the
// real figure; it only resets to $0 while still below the fold, so nobody sees it jump.
// The pill keeps its final width while counting, so nothing beside it moves.
function Count({ to, className }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.style.minWidth = el.offsetWidth + "px";
    el.textContent = money(0);
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (now) => {
        const t = Math.min((now - t0) / 1400, 1);
        el.textContent = money(Math.round(to * (1 - (1 - t) ** 4)));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 1 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.textContent = money(to); };
  }, [to]);
  return <span className={className} ref={ref}>{money(to)}</span>;
}

export function PhoneHome({ go, feed = false }) {
  const jobs = [
    { name: "screenpipe", role: "Software Engineer", when: "2026", to: "/screenpipe" },
    { name: "Mediar", role: "Open Source Developer", when: "2025 · 2026", to: "/mediar" },
  ];
  const funding = [
    { name: "GitHub Sponsors", what: `${SPONSORS.count} sponsorships from Louis Beaumont`, pill: money(SPONSORS.amount), amount: SPONSORS.amount, to: "https://github.com/sponsors/divanshu-go" },
    { name: "Algora", what: `${ALGORA.bounties} paid bounties on screenpipe`, pill: money(ALGORA.amount), amount: ALGORA.amount, to: "https://algora.io/divanshu-go" },
  ];
  const rows = (id, items) => <Rows id={id} items={items} go={go} site={feed} />;
  return (
    <div className="ph">
      <img className="ph-photo" src={portrait} width="459" height="459" alt="Divanshu Grover" />
      <p>
        I'm Divanshu, a self-taught <Tag img={ferris} rust>Rust</Tag> engineer in{" "}
        <Tag img={indiaFlag} flag>Jaipur, India</Tag>, working remotely.
      </p>
      <p>
        Most recently I was at <Tag img={screenpipe}>screenpipe</Tag> during its <Tag img={yc}>YC S26</Tag> batch,
        working on the Rust capture engine, the coding agent chat and the releases for{" "}
        <Tag mask={appleIcon}>macOS</Tag>, <Tag img={windowsIcon}>Windows</Tag> and <Tag mask={linuxIcon}>Linux</Tag>.
      </p>
      <svg className="ph-tilde" viewBox="0 0 40 10" aria-hidden="true"><path d="M2 6c6-6 12-6 18 0s12 6 18 0" /></svg>
      <p>
        I owe a lot to <Tag img={louis} round>Louis Beaumont</Tag>, who founded screenpipe. I started
        with <Tag img={algora}>Algora</Tag> bounties on his project, he backed me through{" "}
        <Tag img={sponsors}>GitHub Sponsors</Tag>, and that work led to <Tag img={mediar}>Mediar</Tag> and
        then to his team at <Tag img={screenpipe}>screenpipe</Tag>.
      </p>

      <h2 className="ph-label">Experience</h2>
      {rows("jobs", jobs.map((j) => ({ to: j.to, title: j.name, sub: j.role, pill: j.when })))}

      <h2 className="ph-label">Funding</h2>
      {rows("funding", funding.map((f) => ({ to: f.to, title: f.name, sub: f.what, pill: f.pill, amount: f.amount })))}

      <h2 className="ph-label">Featured</h2>
      {feed ? <Feed /> : <Featured bare />}

      <h2 className="ph-label">Connect</h2>
      <footer className="ph-foot">
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <a href="https://github.com/divanshu-go" target="_blank" rel="noreferrer"><span>github.com/</span>divanshu-go</a>
        <a href="https://www.linkedin.com/in/divanshu-go/" target="_blank" rel="noreferrer"><span>linkedin.com/in/</span>divanshu-go</a>
        <a href={import.meta.env.BASE_URL + "resume"}><span>divanshu-go.github.io/</span>resume</a>
        <button type="button" className="ph-top" onClick={(e) => e.currentTarget.closest(".ph").scrollIntoView({ behavior: "smooth" })}>Back to top ↑</button>
      </footer>
    </div>
  );
}

export function Overview({ go, slot }) {
  const actions = (
    <a className="tb-cal" href="https://cal.com/divanshu-grover" target="_blank" rel="noreferrer">
      <img src={calIcon} alt="" />
      Book a Call
    </a>
  );
  return (
    <>
      {slot && createPortal(actions, slot)}
      <PhoneHome go={go} />
    </>
  );
}

export function Recognition() {
  return (
    <div className="rec">
      <p className="pane-lede">
        {money(ALGORA.amount + SPONSORS.amount)} earned from open source, all of it for work on
        screenpipe and Mediar.
      </p>
      <div className="rec-grid">
        <article className="card rec-card">
          <img className="rec-logo" src={algora} alt="" />
          <p className="rec-amount">{money(ALGORA.amount)}</p>
          <h2><a href="https://algora.io/divanshu-go" target="_blank" rel="noreferrer">Algora bounties ↗</a></h2>
          <p>
            {ALGORA.bounties} paid bounties, all for work on screenpipe: open issues with a reward
            attached, each solved and merged.
          </p>
        </article>
        <article className="card rec-card">
          <img className="rec-logo" src={sponsors} alt="" />
          <p className="rec-amount">{money(SPONSORS.amount)}</p>
          <h2><a href="https://github.com/sponsors/divanshu-go" target="_blank" rel="noreferrer">GitHub Sponsors ↗</a></h2>
          <p>
            {SPONSORS.count} one-time sponsorships from{" "}
            <a className="person" href="https://github.com/louis030195" target="_blank" rel="noreferrer">
              <img src={louis} alt="" />Louis Beaumont
            </a>
            , for my open-source work on screenpipe and Mediar.
          </p>
        </article>
      </div>
    </div>
  );
}

export function OpenSource() {
  return (
    <div className="os">
      <p className="pane-lede">
        {elsewhereCount} more merged PRs across {elsewhere.length} other projects.
      </p>
      <ul className="card list">
        {elsewhere.map((e) => (
          <li key={e.repo} className="os-row">
            {e.logo ? <img src={LOGOS[e.logo]} alt="" /> : <span className="os-tile" aria-hidden="true">{e.org[0]}</span>}
            <div>
              <a href={e.url} target="_blank" rel="noreferrer"><strong>{e.org}</strong> ↗</a>
              <p>{e.text}</p>
            </div>
            <span className="os-count">{e.count} {e.count === 1 ? "PR" : "PRs"}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
