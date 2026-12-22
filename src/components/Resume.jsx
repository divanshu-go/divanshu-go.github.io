import { useSyncExternalStore } from "react";
import "@fontsource/eb-garamond/latin-400.css";
import "@fontsource/eb-garamond/latin-400-italic.css";
import "@fontsource/eb-garamond/latin-500.css";
import "@fontsource/eb-garamond/latin-600.css";
import portrait from "../assets/divanshu-grover.jpg";
import algora from "../assets/algora.png";
import sponsors from "../assets/github-sponsors.png";
import louis from "../assets/louis-beaumont.png";
import mediar from "../assets/mediar.svg";
import screenpipe from "../assets/screenpipe.png";
import yc from "../assets/yc.svg";
import { highlightsFor } from "../data";
import "../App.css";

// ?photo=0 renders the photo-free version used for the ATS PDF. The prerendered page has
// the photo; reading the URL through the store lets hydration match, then update.
const noop = () => () => {};
const photoInUrl = () => new URLSearchParams(window.location.search).get("photo") !== "0";

function Icon({ d }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

export default function Resume() {
  const showPhoto = useSyncExternalStore(noop, photoInUrl, () => true);
  const bullets = (role) =>
    highlightsFor(role).map((h) => <li key={h.ids[0]}>{h.bullet}</li>);
  return (
    <main className="resume">
      <header className="masthead">
        {showPhoto && <img className="portrait" src={portrait} width="459" height="459" alt="Divanshu Grover" />}
        <div className="identity">
          <h1>Divanshu Grover</h1>
          <p className="tagline">Software Engineer · Rust, desktop systems and developer tools</p>
          <address>
            <span>Jaipur, India</span>
            <a href="mailto:divanshugrover2009@gmail.com">divanshugrover2009@gmail.com</a>
            <a href="https://github.com/divanshu-go">github.com/divanshu-go</a>
            <a href="https://www.linkedin.com/in/divanshu-go/">linkedin.com/in/divanshu-go</a>
          </address>
        </div>
      </header>

      <section>
        <h2>Experience</h2>

        <article className="job">
          <div className="job-head">
            <h3>
              <img className="org-logo" src={screenpipe} alt="" />
              <a href="https://github.com/screenpipe/screenpipe">screenpipe</a>
              <span className="batch"><img src={yc} alt="" />YC S26</span>
            </h3>
            <span className="when">Mar 2026 – Sep 2026</span>
          </div>
          <div className="job-sub">
            <em>Software Engineer</em>
            <span>San Francisco, CA (Remote)</span>
          </div>
          <ul>{bullets("screenpipe")}</ul>
        </article>

        <article className="job">
          <div className="job-head">
            <h3>
              <img className="org-logo" src={mediar} alt="" />
              <a href="https://github.com/mediar-ai">Mediar, Inc.</a>
            </h3>
            <span className="when">Jan 2025 – Feb 2026</span>
          </div>
          <div className="job-sub">
            <em>Open Source Developer · Terminator and mediar-app</em>
            <span>San Francisco, CA (Remote)</span>
          </div>
          <ul>{bullets("mediar")}</ul>
        </article>
      </section>

      <section>
        <h2>Open-source recognition</h2>
        <div className="credit">
          <img className="org-logo" src={algora} alt="" />
          <p><a href="https://algora.io/divanshu-go"><strong>Algora</strong></a> · Earned
            $4,617 from 56 bounties for work on screenpipe.</p>
        </div>
        <div className="credit">
          <img className="org-logo" src={sponsors} alt="" />
          <p><a href="https://github.com/sponsors/divanshu-go"><strong>GitHub Sponsors</strong></a> ·{" "}
            <a className="person" href="https://github.com/louis030195"><img className="avatar" src={louis} alt="" />Louis Beaumont</a>{" "}
            gave $10,050 in 16 sponsorships for my screenpipe and Mediar work.</p>
        </div>
      </section>

      <section>
        <h2>Skills</h2>
        <dl className="skills">
          <dt>Languages</dt>
          <dd>Rust, TypeScript, Python</dd>
          <dt>Systems</dt>
          <dd>Audio pipelines, desktop UI automation, Tauri, MCP servers, PyO3 and Node bindings</dd>
          <dt>Shipping</dt>
          <dd>Cross-platform CI/CD, Windows ARM64, code signing, npm and Python wheel packaging</dd>
        </dl>
      </section>

      <footer>
        <a href={import.meta.env.BASE_URL}><Icon d="M15 18l-6-6 6-6" />Portfolio</a>
        <span className="footer-gap" />
        <a href={import.meta.env.BASE_URL + "Divanshu-Grover-Resume.pdf"} download><Icon d="M12 4v11m-5-5 5 5 5-5M5 20h14" />Download PDF</a>
        <a href={import.meta.env.BASE_URL + "Divanshu-Grover-Resume-No-Photo.pdf"} download><Icon d="M12 4v11m-5-5 5 5 5-5M5 20h14" />PDF without photo</a>
      </footer>
    </main>
  );
}
