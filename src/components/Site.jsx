import { lazy, Suspense, useEffect, useRef, useState } from "react";
import calIcon from "../assets/cal.png";
import { PANES, TITLES, useRoute } from "../routes";
import { PhoneHome, Recognition } from "./Panes";
import "../desktop.css";

// Both pull in the full work list, so they load only when needed.
const Company = lazy(() => import("./Company"));
const Spotlight = lazy(() => import("./Spotlight"));

// Wider screens: the phone home page as a calm, centred site, without the macOS shell.
const NAV_TOP = 16; // .site-nav { top } in desktop.css

export default function Site() {
  const [spot, setSpot] = useState(false);
  const [slot, setSlot] = useState(null);
  const [navHidden, setNavHidden] = useState(false);
  const root = useRef(null);
  const lastY = useRef(0);
  const [path, go] = useRoute(root);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSpot((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // The nav stays put everywhere except over the Featured cards: there it slides away while
  // scrolling down so it never sits on top of them, and comes back after a deliberate scroll
  // up. lastY is the turning point: the lowest point while going down, the highest while
  // going up, so small trackpad bounces don't bring the nav back over the cards.
  const onScroll = (e) => {
    const y = e.currentTarget.scrollTop;
    const nav = e.currentTarget.querySelector(".site-nav");
    const feed = e.currentTarget.querySelector(".site .ph > .feed")?.getBoundingClientRect();
    const over = feed && feed.top < NAV_TOP + nav.offsetHeight && feed.bottom > NAV_TOP; // the nav sticks at NAV_TOP
    if (!over) setNavHidden(false);
    else if (y > lastY.current) setNavHidden(true);
    else if (lastY.current - y < 80) return; // keep the turning point until the climb is real
    else setNavHidden(false);
    lastY.current = y;
  };

  // A soft light follows the pointer across the page.
  const onMove = (e) => {
    root.current.style.setProperty("--mx", `${e.clientX}px`);
    root.current.style.setProperty("--my", `${e.clientY}px`);
  };

  const page =
    path === "/screenpipe" ? <Suspense><Company role="screenpipe" slot={slot} /></Suspense>
    : path === "/mediar" ? <Suspense><Company role="mediar" slot={slot} /></Suspense>
    : path === "/recognition" ? <Recognition />
    : <PhoneHome go={go} feed />;

  return (
    <div className="desktop site" ref={root} onScroll={onScroll} onMouseMove={onMove}>
      <nav className={`site-nav glass${navHidden ? " away" : ""}`} aria-label="Site">
        {path === "/" ? (
          <span className="site-name">Divanshu Grover</span>
        ) : (
          <button type="button" className="site-back" onClick={() => go("/")} aria-label="Back to home">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" /></svg>
            {TITLES[path]}
          </button>
        )}
        <span className="site-actions" ref={setSlot} />
        <button type="button" className="site-search" onClick={() => setSpot(true)} aria-label="Search (⌘K)" title="Search">
          <kbd>⌘K</kbd>
        </button>
        <a className="tb-cal" href="https://cal.com/divanshu-grover" target="_blank" rel="noreferrer">
          <img src={calIcon} alt="" />
          Book a Call
        </a>
      </nav>

      <main className={`site-main${path === "/" ? " site-home" : ""}`} key={path}>
        {page}
      </main>

      {spot && (
        <Suspense>
          <Spotlight open onClose={() => setSpot(false)} panes={PANES} go={go} />
        </Suspense>
      )}
    </div>
  );
}
