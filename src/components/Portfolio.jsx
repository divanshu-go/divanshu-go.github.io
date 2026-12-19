import portrait from "../assets/divanshu-grover.jpg";
import algora from "../assets/algora.png";
import sponsors from "../assets/github-sponsors.png";
import louis from "../assets/louis-beaumont.png";
import mediar from "../assets/mediar.png";
import screenpipe from "../assets/screenpipe.png";
import yc from "../assets/yc.svg";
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
import "../portfolio.css";

const BASE = import.meta.env.BASE_URL;
const LOGOS = {
  daytona, nushell, spaceandtimefdn: spaceAndTime, tscircuit,
  "org-tauri-apps": tauri, "org-kubernetes": kubernetes, "org-cxlinux-ai": cxlinux,
  "org-caravan-bitcoin": caravan, "org-yury": cidre, "org-tabloy": keygate,
};

const ALGORA = { amount: 4617, bounties: 56 };
const SPONSORS = { amount: 7050, count: 13 };
const money = (n) => "$" + n.toLocaleString("en-US");

const COMPANIES = [
  {
    role: "screenpipe",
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
  {
    role: "mediar",
    name: "Mediar, Inc.",
    logo: mediar,
    url: "https://github.com/mediar-ai",
    title: "Open Source Developer",
    when: "Jan 2025 – Feb 2026",
    where: "San Francisco, CA (Remote)",
    intro:
      "Mediar builds Terminator, an open-source Rust engine for automating desktop apps, and the Mediar app on top of it. I took Terminator beyond Windows and beyond Rust: to Linux, to Windows on ARM, and to JavaScript and Python developers through official SDKs.",
  },
];

const STORY = [
  ["Sep 2024", "First merged pull requests, on Daytona's developer-environment CLI."],
  ["Nov 2024", "First contribution to screenpipe, followed by 56 paid bounties through Algora."],
  ["Jan 2025", "Joined Mediar as an open-source developer on Terminator."],
  ["Mar 2026", "Joined screenpipe as a software engineer during its YC S26 batch."],
  ["Jul 2026", "A crash fix merged upstream into Tauri's official menu library."],
];

function Chapter({ h }) {
  const items = itemsOf(h);
  return (
    <article className="chapter">
      <h4>{h.title}</h4>
      <p>{h.bullet}</p>
      <details>
        <summary>
          The {items.length === 1 ? "pull request" : `${items.length} pull requests`} behind this
        </summary>
        <ul>
          {items.map((w) => (
            <li key={w.id}>
              <a href={w.url} target="_blank" rel="noreferrer">
                {w.repo.split("/")[1]} {w.kind === "pr" ? `#${w.number}` : "commit"}
              </a>
              <span className="chapter-date">{fmtMonth(w.date)}</span>
              <span className="chapter-text">{w.bullet}</span>
            </li>
          ))}
        </ul>
      </details>
    </article>
  );
}

function Company({ c }) {
  const chapters = highlightsFor(c.role);
  return (
    <section className="company" id={c.role} aria-labelledby={`${c.role}-name`}>
      <header className="company-head">
        <img className="company-logo" src={c.logo} alt="" />
        <div>
          <h3 id={`${c.role}-name`}>
            <a href={c.url} target="_blank" rel="noreferrer">{c.name}</a>
            {c.yc && (
              <span className="yc">
                <img src={yc} alt="" />
                YC S26
              </span>
            )}
          </h3>
          <p className="company-role">
            {c.title} · {c.when} · {c.where}
          </p>
        </div>
        <p className="company-count">
          <strong>{prCount(c.role)}</strong> merged pull requests
        </p>
      </header>
      <p className="company-intro">{c.intro}</p>
      <div className="chapters">
        {chapters.map((h) => (
          <Chapter key={h.ids[0]} h={h} />
        ))}
      </div>
      <a className="more" href={`${BASE}work?org=${c.role}`}>
        Read all {prCount(c.role)} {c.name.replace(", Inc.", "")} pull requests →
      </a>
    </section>
  );
}

export default function Portfolio() {
  const total = prCount("screenpipe") + prCount("mediar") + elsewhereCount;
  const orgs = 2 + elsewhere.length;
  return (
    <div className="pf">
      <nav className="pf-nav" aria-label="Main">
        <a className="pf-brand" href={BASE}>Divanshu Grover</a>
        <div>
          <a href="#work">Work</a>
          <a href="#recognition">Recognition</a>
          <a href="#open-source">Open source</a>
          <a href={`${BASE}resume`}>Résumé</a>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-text">
          <p className="hero-kicker">Software engineer · Jaipur, India</p>
          <h1>I build the Rust underneath desktop apps.</h1>
          <p className="hero-lede">
            Screen and audio capture, desktop automation, coding agents and the releases that ship
            them to macOS, Windows and Linux. Most recently at{" "}
            <span className="nowrap"><a href="#screenpipe">screenpipe</a> (YC S26)</span>, before that at <a href="#mediar">Mediar</a>.
          </p>
          <div className="hero-actions">
            <a className="btn btn-ink" href={`${BASE}resume`}>View résumé</a>
            <a className="btn" href="mailto:divanshugrover2009@gmail.com">Email me</a>
            <a className="btn" href="https://github.com/divanshu-go" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
        <img className="hero-photo" src={portrait} width="459" height="459" alt="Divanshu Grover" />
      </header>

      <dl className="ledger">
        <div><dt>Merged pull requests</dt><dd>{total}</dd></div>
        <div><dt>At screenpipe</dt><dd>{prCount("screenpipe")}</dd></div>
        <div><dt>At Mediar</dt><dd>{prCount("mediar")}</dd></div>
        <div><dt>Earned from open source</dt><dd>{money(ALGORA.amount + SPONSORS.amount)}</dd></div>
        <div><dt>Organizations</dt><dd>{orgs}</dd></div>
      </dl>

      <section className="story" aria-labelledby="story-title">
        <h2 id="story-title">The story so far</h2>
        <div className="story-body">
          <div className="story-prose">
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
          <ol className="timeline">
            {STORY.map(([when, what]) => (
              <li key={when}>
                <span>{when}</span>
                {what}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="work" id="work" aria-labelledby="work-title">
        <h2 id="work-title">Work</h2>
        {COMPANIES.map((c) => (
          <Company key={c.role} c={c} />
        ))}
      </section>

      <section className="recognition" id="recognition" aria-labelledby="rec-title">
        <h2 id="rec-title">Recognition</h2>
        <div className="rec-grid">
          <article className="rec">
            <img className="rec-logo" src={algora} alt="" />
            <p className="rec-amount">{money(ALGORA.amount)}</p>
            <h3><a href="https://algora.io/divanshu-go" target="_blank" rel="noreferrer">Algora bounties</a></h3>
            <p>
              {ALGORA.bounties} paid bounties, all for work on screenpipe: open issues with a
              reward attached, each solved and merged.
            </p>
          </article>
          <article className="rec">
            <img className="rec-logo" src={sponsors} alt="" />
            <p className="rec-amount">{money(SPONSORS.amount)}</p>
            <h3><a href="https://github.com/sponsors/divanshu-go" target="_blank" rel="noreferrer">GitHub Sponsors</a></h3>
            <p>
              {SPONSORS.count} one-time sponsorships from{" "}
              <a className="person" href="https://github.com/louis030195" target="_blank" rel="noreferrer">
                <img src={louis} alt="" />
                Louis Beaumont
              </a>
              , for my open-source work on screenpipe and Mediar.
            </p>
          </article>
        </div>
      </section>

      <section className="elsewhere" id="open-source" aria-labelledby="os-title">
        <h2 id="os-title">Open source elsewhere</h2>
        <p className="section-lede">
          {elsewhereCount} more merged pull requests across {elsewhere.length} other projects.
        </p>
        <ul className="os-list">
          {elsewhere.map((e) => (
            <li key={e.repo}>
              <a href={e.url} target="_blank" rel="noreferrer" className="os-name">
                {e.logo ? <img src={LOGOS[e.logo]} alt="" /> : <span className="os-dot" aria-hidden="true">{e.org[0]}</span>}
                {e.org}
              </a>
              <span className="os-count">
                {e.count} {e.count === 1 ? "PR" : "PRs"}
              </span>
              <p>{e.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <footer className="pf-foot">
        <h2>Let's build something.</h2>
        <p>I'm looking for my next engineering role at a startup building developer tools or AI infrastructure.</p>
        <div className="hero-actions">
          <a className="btn btn-light" href="mailto:divanshugrover2009@gmail.com">divanshugrover2009@gmail.com</a>
          <a className="btn btn-ghost" href={`${BASE}resume`}>Résumé</a>
          <a className="btn btn-ghost" href="https://github.com/divanshu-go" target="_blank" rel="noreferrer">GitHub</a>
          <a className="btn btn-ghost" href="https://www.linkedin.com/in/divanshu-go/" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}
