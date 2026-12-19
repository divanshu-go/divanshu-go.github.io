import portrait from "../assets/divanshu-grover.jpg";
import algora from "../assets/algora.png";
import sponsors from "../assets/github-sponsors.svg";
import louis from "../assets/louis-beaumont.png";
import mediar from "../assets/mediar.png";
import screenpipe from "../assets/screenpipe.png";
import yc from "../assets/yc.svg";
import "../App.css";

export default function Resume() {
  return (
    <main className="sheet">
      <header>
        <div>
          <h1>Divanshu Grover</h1>
          <p className="specialty">Software Engineer · Rust &amp; Developer Tools</p>
          <address>
            <span>Jaipur, India</span>
            <a href="mailto:divanshugrover2009@gmail.com">divanshugrover2009@gmail.com</a>
            <a href="https://github.com/divanshu-go">GitHub</a>
            <a href="https://www.linkedin.com/in/divanshu-go/">LinkedIn</a>
          </address>
        </div>
        <img src={portrait} width="96" height="96" alt="Divanshu Grover" />
      </header>
      <section>
        <h2>Profile</h2>
        <p>Software engineer specializing in Rust, desktop automation, and developer tools.
          At screenpipe (YC S26), authored 131 pull requests merged into the core repository
          from March through September 2026. At Mediar, brought a Rust automation library
          to developers working in Python and JavaScript.</p>
      </section>
      <section>
        <h2>Experience</h2>
        <article className="position">
          <div className="dates">Mar 2026 – Sep 2026<small>San Francisco, CA</small></div>
          <div className="details">
            <img className="company-mark" alt="" src={screenpipe} />
            <h3>Software Engineer</h3>
            <p className="organization"><a href="https://github.com/screenpipe/screenpipe">screenpipe</a> <img className="yc-mark" src={yc} alt="" /> YC S26</p>
            <ul>
              <li>Integrated Claude Code, Codex, and Cursor into screenpipe chat through the
                <a href="https://github.com/screenpipe/screenpipe/pull/5921"> Agent Client Protocol</a>, giving agents access to local screen and audio context.</li>
              <li>Added acoustic echo cancellation to the recorder, using speaker output as a reference to remove echo from microphone audio before transcription.</li>
              <li>Automated Windows ARM64 builds, code signing, and installer publication alongside existing x64 releases.</li>
              <li>Moved speech-model downloads off the startup path so users could see their first captured frame while the models downloaded.</li>
            </ul>
          </div>
        </article>
        <article className="position">
          <div className="dates">Jan 2025 – Feb 2026<small>San Francisco, CA</small></div>
          <div className="details">
            <img className="company-mark" alt="" src={mediar} />
            <h3>Open Source Developer</h3>
            <p className="organization">Mediar, Inc.</p>
            <ul>
              <li>Built <a href="https://github.com/mediar-ai/terminator/pull/39">Node.js and Python bindings</a> for Terminator, exposing Rust desktop automation APIs for interacting with UI elements and taking screenshots.</li>
              <li>Implemented Windows UI-element screenshots across monitors with different display scaling.</li>
              <li>Published platform-specific Linux, macOS, and Windows binaries behind a single npm install command for terminator-cli.</li>
              <li>Fixed Windows crash recovery in the MCP server wrapper so it could restart the server after a failure.</li>
            </ul>
          </div>
        </article>
      </section>
      <section>
        <h2>Additional open-source contributions</h2>
        <ul>
          <li><strong>Daytona</strong> · Authored 11 merged pull requests. Added per-project Git ahead/behind counts and
            <a href="https://github.com/daytonaio/daytona/pull/1275"> SSH option forwarding</a> to the workspace CLI.</li>
          <li><strong>Nushell</strong> · Fixed <a href="https://github.com/nushell/reedline/pull/903">completion highlighting</a> in Reedline so the shell highlights the matching text within a suggestion.</li>
        </ul>
      </section>
      <section>
        <h2>Technical skills</h2>
        <p><strong>Languages</strong> · Rust, Go, TypeScript, Python</p>
        <p><strong>Tools &amp; systems</strong> · Node.js, PyO3, MCP, desktop automation, audio capture, CI/CD</p>
      </section>
      <section>
        <h2>Open-source achievements</h2>
        <div className="achievements">
          <div><h3><img className="achievement-mark" src={algora} alt="" />56 paid bounties</h3><p>Completed work across four projects, earning $4,617 through <a href="https://algora.io/divanshu-go">Algora</a>.</p></div>
          <div><h3><img className="achievement-mark" src={sponsors} alt="" />$7,050 in sponsorships</h3><p>Received 13 one-time sponsorships from <a className="sponsor-name" href="https://github.com/louis030195"><img className="sponsor-avatar" src={louis} alt="" />Louis Beaumont</a> through <a href="https://github.com/sponsors/divanshu-go">GitHub Sponsors</a>.</p></div>
        </div>
      </section>
      <footer>
        <a href={import.meta.env.BASE_URL + "Divanshu-Grover-Resume.pdf"} download>Download PDF</a>
        <button onClick={() => window.print()}>Print résumé</button>
      </footer>
    </main>
  );
}
