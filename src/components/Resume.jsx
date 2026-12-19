import "@fontsource/eb-garamond/latin-400.css";
import "@fontsource/eb-garamond/latin-400-italic.css";
import "@fontsource/eb-garamond/latin-500.css";
import "@fontsource/eb-garamond/latin-600.css";
import portrait from "../assets/divanshu-grover.jpg";
import algora from "../assets/algora.png";
import sponsors from "../assets/github-sponsors.png";
import louis from "../assets/louis-beaumont.png";
import mediar from "../assets/mediar.png";
import screenpipe from "../assets/screenpipe.png";
import yc from "../assets/yc.svg";
import "../App.css";

const PR = ({ repo, n, children }) => (
  <a href={`https://github.com/${repo}/pull/${n}`}>{children}</a>
);

export default function Resume() {
  return (
    <main className="resume">
      <header className="masthead">
        <img className="portrait" src={portrait} width="459" height="459" alt="Divanshu Grover" />
        <div className="identity">
          <h1>Divanshu Grover</h1>
          <p className="tagline">Software Engineer · Rust, desktop systems &amp; developer tools</p>
          <address>
            <span>Jaipur, India</span>
            <a href="mailto:divanshugrover2009@gmail.com">divanshugrover2009@gmail.com</a>
            <a href="https://github.com/divanshu-go">github.com/divanshu-go</a>
            <a href="https://www.linkedin.com/in/divanshu-go/">linkedin.com/in/divanshu-go</a>
          </address>
        </div>
      </header>

      <p className="summary">
        I build the Rust underneath desktop apps: audio and screen capture, UI automation,
        cross-platform releases. screenpipe merged 131 of my pull requests
        and Mediar merged 63.
      </p>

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
            <span>San Francisco, CA</span>
          </div>
          <ul>
            <li>Connected Claude Code, Codex and Cursor to screenpipe chat over the{" "}
              <PR repo="screenpipe/screenpipe" n={5921}>Agent Client Protocol</PR>, so each
              agent can work with the user’s locally recorded screen and audio.</li>
            <li>Added <PR repo="screenpipe/screenpipe" n={4554}>echo cancellation</PR> with
              WebRTC AEC3, using the speaker stream as the reference to clean the microphone
              track before transcription. Added WASAPI echo cancellation on Windows.</li>
            <li>Cut heap allocations in the capture hot cache from 16 per frame to{" "}
              <PR repo="screenpipe/screenpipe" n={3704}>zero</PR> by sharing frame metadata as{" "}
              <code>Arc&lt;str&gt;</code>.</li>
            <li><PR repo="screenpipe/screenpipe" n={5520}>Locked down the local control server</PR>{" "}
              against hostile web pages and DNS rebinding, and stopped the app sending its local
              API key to remote URLs.</li>
            <li>Shipped <PR repo="screenpipe/screenpipe" n={2442}>Windows ARM64</PR> builds,
              signing and installers alongside x64, and moved the end-to-end tests to run on
              Windows, macOS and Linux.</li>
            <li>Moved speech-model downloads off the startup path, so a fresh install shows its
              first captured frame while the models are still downloading.</li>
          </ul>
        </article>

        <article className="job">
          <div className="job-head">
            <h3>
              <img className="org-logo" src={mediar} alt="" />
              <a href="https://github.com/mediar-ai/terminator">Mediar, Inc.</a>
            </h3>
            <span className="when">Jan 2025 – Feb 2026</span>
          </div>
          <div className="job-sub">
            <em>Open Source Developer · Terminator, a Rust library for desktop automation</em>
            <span>San Francisco, CA</span>
          </div>
          <ul>
            <li>Wrote the <PR repo="mediar-ai/terminator" n={39}>Node.js and Python bindings</PR>{" "}
              (PyO3), letting developers find UI elements, drive them and take screenshots from
              either language.</li>
            <li>Added <PR repo="mediar-ai/terminator" n={69}>Linux support</PR> and Windows ARM64
              builds, then published npm packages and Python wheels for every platform.</li>
            <li>Packaged the CLI so <code>npm install -g terminator-cli</code> installs the right
              native binary on Linux, macOS or Windows.</li>
            <li>Captured UI elements correctly across monitors with different display scales, and
              fixed the Windows wrapper that restarts the MCP server after a crash.</li>
          </ul>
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
            gave $7,050 in 13 one-time sponsorships for my work on screenpipe and mediar.ai.</p>
        </div>
      </section>

      <section>
        <h2>Skills</h2>
        <dl className="skills">
          <dt>Languages</dt>
          <dd>Rust, TypeScript, Python, Go</dd>
          <dt>Systems</dt>
          <dd>Audio capture and echo cancellation, desktop UI automation, Tauri, MCP servers, PyO3 and Node bindings</dd>
          <dt>Shipping</dt>
          <dd>Cross-platform CI/CD, Windows ARM64, code signing, npm and Python wheel packaging</dd>
        </dl>
      </section>

      <footer>
        <a href={import.meta.env.BASE_URL + "Divanshu-Grover-Resume.pdf"} download>Download PDF</a>
        <button type="button" onClick={() => window.print()}>Print</button>
      </footer>
    </main>
  );
}
