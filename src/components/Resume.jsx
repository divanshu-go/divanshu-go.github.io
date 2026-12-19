import portrait from "../assets/divanshu-grover.jpg";
import daytona from "../assets/daytonaio.png";
import nushell from "../assets/nushell.png";
import spaceAndTime from "../assets/spaceandtimefdn.png";
import tscircuit from "../assets/tscircuit.png";
import algora from "../assets/algora.png";
import sponsors from "../assets/github-sponsors.svg";
import louis from "../assets/louis-beaumont.png";
import mediar from "../assets/mediar.png";
import screenpipe from "../assets/screenpipe.png";
import yc from "../assets/yc.svg";
import "../App.css";

export default function Resume() {
  return (
    <main className="resume">
      <header className="masthead">
        <img className="portrait" src={portrait} width="108" height="108" alt="Divanshu Grover" />
        <div>
          <h1>Divanshu Grover</h1>
          <p className="profession">Software engineer</p>
          <p className="specialty">Rust, desktop automation and developer tools</p>
        </div>
      </header>
      <address>
        <span>Jaipur, India</span>
        <a href="mailto:divanshugrover2009@gmail.com">divanshugrover2009@gmail.com</a>
        <a href="https://github.com/divanshu-go">GitHub</a>
        <a href="https://www.linkedin.com/in/divanshu-go/">LinkedIn</a>
      </address>

      <div className="columns">
        <div>
          <section>
            <h2>Experience</h2>
            <article>
              <h3><img className="org-logo" src={screenpipe} alt="" /><a href="https://github.com/screenpipe/screenpipe">screenpipe</a> <span className="batch"><img className="org-logo" src={yc} alt="" /> YC S26</span></h3>
              <p className="role">Software Engineer</p>
              <p className="byline">Mar 2026 – Sep 2026 · San Francisco, CA</p>
              <p className="intro">Screenpipe records screen and audio activity locally. The team merged 131 of my pull requests into its main repository.</p>
              <ul>
                <li>Connected Claude Code, Codex and Cursor to screenpipe chat through the <a href="https://github.com/screenpipe/screenpipe/pull/5921">Agent Client Protocol</a>. This gave each agent access to locally recorded screen and audio context.</li>
                <li>Added echo cancellation before transcription. The recorder uses speaker output to filter the same sound out of the microphone track.</li>
                <li>Added Windows ARM64 to the release pipeline so it builds, signs and publishes installers alongside the x64 release.</li>
                <li>Moved speech-model downloads into the background so a fresh install could show the first captured frame before the models finished downloading.</li>
              </ul>
            </article>
            <article>
              <h3><img className="org-logo" src={mediar} alt="" />Mediar, Inc.</h3>
              <p className="role">Open Source Developer</p>
              <p className="byline">Jan 2025 – Feb 2026 · San Francisco, CA</p>
              <p className="intro">Worked on <a href="https://github.com/mediar-ai/terminator">Terminator</a>, a Rust library for automating desktop apps.</p>
              <ul>
                <li>Wrote the <a href="https://github.com/mediar-ai/terminator/pull/39">Node.js and Python bindings</a> so developers could find UI elements, interact with them and take screenshots.</li>
                <li>Made Windows capture the right UI element even when two monitors used different display scales.</li>
                <li>Packaged the CLI so one npm command installs the right binary on Linux, macOS or Windows.</li>
                <li>Fixed the Windows wrapper that restarts the MCP server after a crash.</li>
              </ul>
            </article>
          </section>
        </div>
        <aside aria-label="Skills, contributions and funding">
          <section>
            <h2>Technical skills</h2>
            <h3 className="item-label">Languages</h3>
            <p>Rust, Go, TypeScript, Python</p>
            <h3 className="item-label">Tools and systems</h3>
            <p>Node.js, PyO3, MCP servers, audio capture, desktop automation, CI/CD</p>
          </section>
          <section className="contributions">
            <h2>Open-source contributions</h2>
            <p><a className="project-name" href="https://github.com/daytonaio/daytona"><img className="org-logo" src={daytona} alt="" />Daytona</a>. Added Git ahead/behind counts for each project and <a href="https://github.com/daytonaio/daytona/pull/1275">SSH option forwarding</a> to the workspace CLI. Daytona merged 11 of my pull requests.</p>
            <p><a className="project-name" href="https://github.com/nushell/reedline"><img className="org-logo" src={nushell} alt="" />Nushell</a>. Fixed a <a href="https://github.com/nushell/reedline/pull/903">Reedline completion bug</a> so the shell highlights the part of a suggestion that matches what you typed.</p>
          </section>
          <section>
            <h2>Open-source funding</h2>
            <h3><img className="org-logo" src={algora} alt="" /><a href="https://algora.io/divanshu-go">Algora</a></h3>
            <p>Earned $4,617 from 56 paid bounties across four projects.</p>
            <ul className="org-list" aria-label="Organizations featured on my Algora profile">
              <li><a href="https://github.com/screenpipe/screenpipe"><img className="org-logo" src={screenpipe} alt="" />mediar.ai</a></li>
              <li><a href="https://github.com/spaceandtimefdn/sxt-proof-of-sql" title="Space and Time: Proof of SQL"><img className="org-logo" src={spaceAndTime} alt="" />Space and Time</a></li>
              <li><a href="https://github.com/tscircuit"><img className="org-logo" src={tscircuit} alt="" />tscircuit</a></li>
            </ul>
            <h3><img className="org-logo" src={sponsors} alt="" /><a href="https://github.com/sponsors/divanshu-go">GitHub Sponsors</a></h3>
            <p><a href="https://github.com/louis030195"><img className="avatar" src={louis} alt="" />Louis Beaumont</a> supported my open-source work with 13 one-time sponsorships totaling $7,050.</p>
          </section>
        </aside>
      </div>
      <footer>
        <a href={import.meta.env.BASE_URL + "Divanshu-Grover-Resume.pdf"} download>Download PDF</a>
        <button onClick={() => window.print()}>Print résumé</button>
      </footer>
    </main>
  );
}
