import { createPortal } from "react-dom";
// Content panes shown inside the desktop window.
import portrait from "../assets/divanshu-grover.jpg";
import algora from "../assets/algora.png";
import sponsors from "../assets/github-sponsors.png";
import louis from "../assets/louis-beaumont.png";
import mediar from "../assets/mediar.svg";
import screenpipe from "../assets/screenpipe.png";
import yc from "../assets/yc.svg";
import mailIcon from "../assets/mail.svg";
import githubIcon from "../assets/github.svg";
import contactsIcon from "../assets/contacts.svg";
import daytona from "../assets/daytonaio.png";
import nushell from "../assets/nushell.png";
import spaceAndTime from "../assets/spaceandtimefdn.png";
import tscircuit from "../assets/tscircuit.png";
import tauri from "../assets/org-tauri-apps.png";
import kubernetes from "../assets/org-kubernetes.png";
import cxlinux from "../assets/org-cxlinux-ai.png";
import caravan from "../assets/org-caravan-bitcoin.png";
import cidre from "../assets/org-yury.png";
import keygate from "../assets/org-tabloy.png";
import { elsewhere, elsewhereCount, fmtMonth, highlightsFor, itemsOf, prCount } from "../data";

const LOGOS = {
  daytona, nushell, spaceandtimefdn: spaceAndTime, tscircuit,
  "org-tauri-apps": tauri, "org-kubernetes": kubernetes, "org-cxlinux-ai": cxlinux,
  "org-caravan-bitcoin": caravan, "org-yury": cidre, "org-tabloy": keygate,
};

export const ALGORA = { amount: 4617, bounties: 56 };
export const SPONSORS = { amount: 7050, count: 13 };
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

const STORY = [
  ["Sep 2024", "First merged pull requests, on Daytona's developer-environment CLI."],
  ["Nov 2024", "First contribution to screenpipe, followed by 56 paid bounties through Algora."],
  ["Jan 2025", "Joined Mediar as an open-source developer on Terminator."],
  ["Mar 2026", "Joined screenpipe as a software engineer during its YC S26 batch."],
  ["Jul 2026", "A crash fix merged upstream into Tauri's official menu library."],
];

export function Overview({ go, slot }) {
  const actions = (
    <>
      <a className="tb-icon" href={import.meta.env.BASE_URL + "resume"} aria-label="Open résumé" title="Open résumé">
        <img src={contactsIcon} alt="" />
      </a>
      <a className="tb-icon" href={`mailto:${EMAIL}`} aria-label="Email me" title="Email me">
        <img src={mailIcon} alt="" />
      </a>
    </>
  );
  const total = prCount("screenpipe") + prCount("mediar") + elsewhereCount;
  const stats = [
    ["Merged pull requests", total, "/work"],
    ["At screenpipe", prCount("screenpipe"), "/screenpipe"],
    ["At Mediar", prCount("mediar"), "/mediar"],
    ["Earned from open source", money(ALGORA.amount + SPONSORS.amount), "/recognition"],
    ["Organizations", 2 + elsewhere.length, "/open-source"],
  ];
  return (
    <div className="ov">
      {slot && createPortal(actions, slot)}
      <header className="ov-hero">
        <img className="ov-photo" src={portrait} width="459" height="459" alt="Divanshu Grover" />
        <div>
          <p className="ov-kicker">Software engineer · Jaipur, India</p>
          <h1>I build the Rust underneath desktop apps.</h1>
          <p className="ov-lede">
            Screen and audio capture, desktop automation, coding agents and the releases that ship
            them to macOS, Windows and Linux. Most recently at{" "}
            <button type="button" className="inline-link" onClick={() => go("/screenpipe")}>screenpipe</button>{" "}
            <span className="nowrap">(YC S26)</span>, before that at{" "}
            <button type="button" className="inline-link" onClick={() => go("/mediar")}>Mediar</button>.
          </p>
        </div>
      </header>

      <ul className="stats">
        {stats.map(([label, value, to]) => (
          <li key={label}>
            <button type="button" onClick={() => go(to)}>
              <span className="stat-value">{value}</span>
              <span className="stat-label">{label}</span>
            </button>
          </li>
        ))}
      </ul>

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
            {STORY.map(([when, what]) => (
              <li key={when}>
                <span>{when}</span>
                {what}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}

function Chapter({ h }) {
  const items = itemsOf(h);
  return (
    <details className="chapter">
      <summary>
        <span className="chapter-head">
          <strong>{h.title}</strong>
          <span className="chapter-count">{items.length} {items.length === 1 ? "PR" : "PRs"}</span>
        </span>
        <span className="chapter-lede">{h.bullet}</span>
      </summary>
      <ul>
        {items.map((w) => (
          <li key={w.id}>
            <a href={w.url} target="_blank" rel="noreferrer">
              {w.repo.split("/")[1]} {w.kind === "pr" ? `#${w.number}` : "commit"} ↗
            </a>
            <span className="chapter-date">{fmtMonth(w.date)}</span>
            <p>{w.bullet}</p>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function Company({ role, go, slot }) {
  const c = COMPANIES[role];
  return (
    <div className="co">
      <header className="card co-head">
        <img className="co-logo" src={c.logo} alt="" />
        <div className="co-id">
          <h1>
            {c.name}
            {c.yc && (
              <span className="yc"><img src={yc} alt="" />YC S26</span>
            )}
          </h1>
          <p>{c.title}</p>
          <p className="co-meta">{c.when} · {c.where}</p>
        </div>
        <div className="co-count">
          <strong>{prCount(role)}</strong>
          merged PRs
        </div>
      </header>
      <p className="co-intro">{c.intro}</p>
      <section className="group">
        <h2 className="group-title">Highlights</h2>
        <div className="card list">
          {highlightsFor(role).map((h) => (
            <Chapter key={h.ids[0]} h={h} />
          ))}
        </div>
      </section>
      {slot &&
        createPortal(
          <>
            <button type="button" className="tb-pill" onClick={() => go(`/work?org=${role}`)}>
              Browse all {prCount(role)} PRs
            </button>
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
        {elsewhereCount} more merged pull requests across {elsewhere.length} other projects.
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
