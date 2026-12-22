import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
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
import mailIcon from "../assets/mail.svg";
import featAgents from "../assets/feat-agents.webp";
import featPermissions from "../assets/feat-permissions.webp";
import featSidebar from "../assets/feat-sidebar.webp";
import featTray from "../assets/feat-tray.webp";
import featTerminator from "../assets/feat-terminator.webp";
import githubIcon from "../assets/github.svg";
import contactsIcon from "../assets/contacts.svg";
import nushell from "../assets/nushell.png";
import spaceAndTime from "../assets/spaceandtimefdn.png";
import tscircuit from "../assets/tscircuit.png";
import tauri from "../assets/org-tauri-apps.png";
import kubernetes from "../assets/org-kubernetes.png";
import cxlinux from "../assets/org-cxlinux-ai.png";
import caravan from "../assets/org-caravan-bitcoin.png";
import cidre from "../assets/org-yury.png";
import keygate from "../assets/org-tabloy.png";
import { elsewhere, elsewhereCount, fmtMonth, itemsOf, prCount, workGroupsFor } from "../data";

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

// [when, what, logo, where it leads: a pane path or an external URL]
const STORY = [
  ["Nov 2024", "First contribution to screenpipe, followed by 56 paid bounties through Algora.", algora, "/recognition"],
  ["Jan 2025", "Joined Mediar as an open-source developer on Terminator.", mediar, "/mediar"],
  ["Dec 2025", "Louis Beaumont, screenpipe's founder, became my first GitHub Sponsor.", sponsors, "/recognition"],
  ["Mar 2026", "Joined screenpipe as a software engineer during its YC S26 batch.", screenpipe, "/screenpipe"],
  ["Jul 2026", "A crash fix merged upstream into Tauri's official menu library.", tauri, "https://github.com/tauri-apps/muda/pull/361"],
];

// [name, logo, pane path or URL]
// Sorted by stars on each organization's most-starred repo (GitHub, Dec 2026).
const SHIPPED_AT = [
  ["Kubernetes", kubernetes, "/open-source"],
  ["Tauri", tauri, "https://github.com/tauri-apps/muda/pull/361"],
  ["Nushell", nushell, "/open-source"],
  ["screenpipe", screenpipe, "/screenpipe"],
  ["Space and Time", spaceAndTime, "/open-source"],
  ["tscircuit", tscircuit, "/open-source"],
  ["Mediar", mediar, "/mediar"],
];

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
    <section className={bare ? "" : "group"}>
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

// Counts a number up from zero once, unless the visitor prefers reduced motion.
function CountUp({ value, format = (n) => n }) {
  const still = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [shown, setShown] = useState(still ? value : 0);
  useEffect(() => {
    if (still) return;
    let frame;
    const start = performance.now();
    const tick = (t) => {
      const k = Math.min(1, (t - start) / 1100);
      setShown(Math.round(value * (1 - Math.pow(1 - k, 3))));
      if (k < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, still]);
  return <span aria-label={format(value)}>{format(shown)}</span>;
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

// Phones get their own quiet home page: a short intro, then plain lists with a pill on the right.
// The desktop Overview is hidden there (desktop.css), and this is hidden on desktop.
function PhoneHome({ go }) {
  const jobs = [
    { name: "screenpipe", role: "Software Engineer", when: "2026", to: "/screenpipe" },
    { name: "Mediar", role: "Open Source Developer", when: "2025 · 2026", to: "/mediar" },
  ];
  const funding = [
    { name: "GitHub Sponsors", what: `${SPONSORS.count} sponsorships from Louis Beaumont`, pill: money(SPONSORS.amount), to: "https://github.com/sponsors/divanshu-go" },
    { name: "Algora", what: `${ALGORA.bounties} paid bounties on screenpipe`, pill: money(ALGORA.amount), to: "https://algora.io/divanshu-go" },
  ];
  const Row = ({ to, title, sub, pill }) => (
    <li>
      <Go to={to} go={go} className="ph-row">
        <span className="ph-row-text">
          <span className="ph-row-title">{title}</span>
          {sub && <span className="ph-row-sub">{sub}</span>}
        </span>
        <span className="ph-pill">{pill}</span>
      </Go>
    </li>
  );
  return (
    <div className="ph">
      <img className="ph-photo" src={portrait} width="459" height="459" alt="Divanshu Grover" />
      <p>
        I'm Divanshu, a self-taught <Tag img={ferris} rust>Rust</Tag> engineer in{" "}
        <Tag img={indiaFlag} flag>Jaipur, India</Tag>. I work remotely.
      </p>
      <p>
        Most recently I was a software engineer at <Tag img={screenpipe}>screenpipe</Tag> during
        its <Tag img={yc}>YC S26</Tag> batch. I worked on the Rust capture engine behind the macOS app,
        the chat that hosts coding agents, and the release pipeline that ships it to{" "}
        <Tag mask={appleIcon}>macOS</Tag>, <Tag img={windowsIcon}>Windows</Tag> and <Tag mask={linuxIcon}>Linux</Tag>.
      </p>
      <svg className="ph-tilde" viewBox="0 0 40 10" aria-hidden="true"><path d="M2 6c6-6 12-6 18 0s12 6 18 0" /></svg>
      <p>
        I started as an open-source contributor to screenpipe in late 2024 and earned $4,617
        from 56 <Tag img={algora}>Algora</Tag> bounties. That work led to a job at{" "}
        <Tag img={mediar}>Mediar</Tag> building Terminator, and then to the screenpipe team.{" "}
        <Tag img={louis} round>Louis Beaumont</Tag> backed my screenpipe and Mediar work with 16{" "}
        <Tag img={sponsors}>GitHub Sponsors</Tag> sponsorships, $10,050 in total.
      </p>
      <p>
        I write Rust, TypeScript and Python. Most of it is audio pipelines, desktop UI automation,{" "}
        <Tag img={tauri}>Tauri</Tag> apps, MCP servers, and PyO3 and Node bindings. I also do release
        engineering: cross-platform CI/CD, code signing, Windows ARM64 builds, and npm and Python packaging.
      </p>
      <p>I'm looking for my next role.</p>

      <h2 className="ph-label">Experience</h2>
      <ul className="ph-list">
        {jobs.map((j) => <Row key={j.name} to={j.to} title={j.name} sub={j.role} pill={j.when} />)}
      </ul>

      <h2 className="ph-label">Funding</h2>
      <ul className="ph-list">
        {funding.map((f) => <Row key={f.name} to={f.to} title={f.name} sub={f.what} pill={f.pill} />)}
      </ul>

      <h2 className="ph-label">Featured</h2>
      <Featured bare />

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
    <>
      <a className="tb-icon" href={import.meta.env.BASE_URL + "resume"} aria-label="Open resume" title="Open resume">
        <img src={contactsIcon} alt="" />
      </a>
      <a className="tb-icon" href={`mailto:${EMAIL}`} aria-label="Email me" title="Email me">
        <img src={mailIcon} alt="" />
      </a>
    </>
  );
  const total = prCount("screenpipe") + prCount("mediar") + elsewhereCount;
  const stats = [
    ["Merged PRs", total, "/screenpipe"],
    ["At screenpipe", prCount("screenpipe"), "/screenpipe"],
    ["At Mediar", prCount("mediar"), "/mediar"],
    ["OSS earnings", ALGORA.amount + SPONSORS.amount, "/recognition", money],
    ["Organizations", 2 + elsewhere.length, "/open-source"],
  ];
  return (
    <>
      {slot && createPortal(actions, slot)}
      <PhoneHome go={go} />
      <div className="ov">
      <header className="ov-hero">
        <img className="ov-photo" src={portrait} width="459" height="459" alt="Divanshu Grover" />
        <div>
          <p className="ov-kicker">Software engineer · Jaipur, India</p>
          <h1>I build the Rust underneath desktop apps.</h1>
          <p className="ov-lede">
            Screen and audio capture, desktop automation, coding agents and the releases that ship
            them to macOS, Windows and Linux.{" "}
            Most recently at{" "}
            <button type="button" className="inline-link" onClick={() => go("/screenpipe")}>screenpipe</button>{" "}
            <span className="nowrap">(YC S26)</span>, before that at{" "}
            <button type="button" className="inline-link" onClick={() => go("/mediar")}>Mediar</button>.
          </p>
        </div>
      </header>

      <ul className="stats">
        {stats.map(([label, value, to, format]) => (
          <li key={label}>
            <button type="button" onClick={() => go(to)}>
              <span className="stat-value"><CountUp value={value} format={format} /></span>
              <span className="stat-label">{label}<span className="stat-go" aria-hidden="true">›</span></span>
            </button>
          </li>
        ))}
      </ul>

      <section className="shipped" aria-label="Shipped code at">
        <h2 className="group-title">Shipped code at</h2>
        <ul>
          {SHIPPED_AT.map(([name, logo, to]) => (
            <li key={name}>
              <Go to={to} go={go} className="shipped-item">
                <img src={logo} alt="" />
                {name}
              </Go>
            </li>
          ))}
        </ul>
      </section>

      <Featured />

      <section className="group">
        <h2 className="group-title">The story so far</h2>
        <div className="story">
          <div className="card story-prose">
            <p>
              I taught myself to program, and I learned to ship in public: my work at screenpipe and
              Terminator is open source, reviewed and merged where anyone can read it.
            </p>
            <p>
              It started with small fixes to other people's tools. Bounties on screenpipe turned
              into a steady run of merged work, then into a role at Mediar building Terminator, and
              finally into a seat on the screenpipe team as it went through Y Combinator.
            </p>
            <p>
              The work I like best sits where software meets the operating system: audio callbacks
              that must never stall, crashes that only happen on one version of macOS, installers
              that have to work on a machine I will never see.
            </p>
          </div>
          <ol className="card timeline">
            {STORY.map(([when, what, logo, to]) => (
              <li key={when}>
                <Go to={to} go={go} className="tl-link">
                  <img src={logo} alt="" />
                  <span>
                    <span className="tl-when">{when}</span>
                    {what}
                  </span>
                </Go>
              </li>
            ))}
          </ol>
        </div>
      </section>
      </div>
    </>
  );
}

function Chapter({ h }) {
  const items = itemsOf(h);
  // The badge counts PRs only; directly pushed work is listed but not counted as a PR.
  const prs = items.filter((w) => w.kind === "pr").length;
  return (
    <details className="chapter">
      <summary>
        <span className="chapter-head">
          <strong>{h.title}</strong>
          {prs > 0 && <span className="chapter-count">{prs} {prs === 1 ? "PR" : "PRs"}</span>}
        </span>
        <span className="chapter-lede">{h.bullet}</span>
      </summary>
      <ul>
        {items.map((w) => (
          <li key={w.id}>
            <a href={w.url} target="_blank" rel="noreferrer">
              {w.repo.split("/")[1]} {w.kind === "pr" ? `#${w.number}` : w.id.split("@")[1]} ↗
            </a>
            <span className="chapter-date">{fmtMonth(w.date)}</span>
            <p>{w.bullet}</p>
          </li>
        ))}
      </ul>
    </details>
  );
}

// Logo, name, role and dates: the company pane's header.
function CompanyId({ c }) {
  return (
    <>
      <img className="co-logo" src={c.logo} alt="" />
      <span className="co-id">
        <h1 className="co-name">
          {c.name}
          {c.yc && (
            <span className="yc"><img src={yc} alt="" />YC S26</span>
          )}
        </h1>
        <span className="co-role">{c.title}</span>
        <span className="co-meta">{c.when}<span className="co-where"> · {c.where}</span></span>
      </span>
    </>
  );
}

export function Company({ role, slot }) {
  const c = COMPANIES[role];
  return (
    <div className="co">
      <header className="card co-head">
        <CompanyId c={c} />
        <div className="co-count">
          <strong>{prCount(role)}</strong>
          merged PRs
        </div>
      </header>
      <p className="co-intro">{c.intro}</p>
      <section className="group">
        <h2 className="group-title">Highlights</h2>
        <div className="card list">
          {workGroupsFor(role).map((h) => (
            <Chapter key={h.ids[0]} h={h} />
          ))}
        </div>
      </section>
      {slot &&
        createPortal(
          <>
            <a className="tb-icon" href={c.url} target="_blank" rel="noreferrer" aria-label="Open on GitHub" title="Open on GitHub">
              <img src={githubIcon} alt="" />
            </a>
          </>,
          slot,
        )}
    </div>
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
