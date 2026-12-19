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
        <p>Divanshu Grover builds open-source developer tools. At screenpipe (YC S26),
          he works on the Rust software that gives AI agents access to screen and audio
          activity captured on a user’s computer. His earlier work at Mediar focused on
          Windows automation and the tools developers use to install and run it.</p>
      </section>
      <section>
        <h2>Experience</h2>
        <article className="position">
          <div className="dates">Mar 2026 – Present<small>San Francisco, CA</small></div>
          <div className="details">
            <img className="company-mark" alt="" src={screenpipe} />
            <h3>Software Engineer</h3>
            <p className="organization"><a href="https://github.com/screenpipe/screenpipe">screenpipe</a> <img className="yc-mark" src={yc} alt="" /> YC S26</p>
            <ul>
              <li>Contribute to the Rust core for local screen and audio capture.</li>
              <li>Maintain cross-platform builds for Windows and macOS.</li>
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
              <li>Built a wrapper that restarts the MCP server after a crash.</li>
              <li>Linked the C runtime statically for Windows ARM64 builds.</li>
              <li>Packaged terminator-cli for installation through npm.</li>
            </ul>
          </div>
        </article>
      </section>
      <section>
        <h2>Technical skills</h2>
        <p><strong>Languages</strong> · Rust, Go, TypeScript, Python</p>
        <p><strong>Tools &amp; systems</strong> · MCP servers, command-line tools, cross-platform builds, release automation</p>
      </section>
      <section>
        <h2>Open-source achievements</h2>
        <div className="achievements">
          <div><h3><img className="achievement-mark" src={algora} alt="" />56 paid bounties</h3><p>Completed work across four projects, earning $4,617 through <a href="https://algora.io/divanshu-go">Algora</a>.</p></div>
          <div><h3><img className="achievement-mark" src={sponsors} alt="" />$7,050 in sponsorships</h3><p>Received 13 one-time sponsorships from <a className="sponsor-name" href="https://github.com/louis030195"><img className="sponsor-avatar" src={louis} alt="" />Louis Beaumont</a> through <a href="https://github.com/sponsors/divanshu-go">GitHub Sponsors</a>.</p></div>
        </div>
      </section>
      <section>
        <h2>Selected project</h2>
        <h3><a href="https://github.com/divanshu-go/sparegrid">Sparegrid</a></h3>
        <p>Built the React site for a marketplace for embedding jobs on idle GPUs. Added browser smoke tests, pull request previews, and production release checks for Cloudflare Pages.</p>
      </section>
      <footer>
        <a href={import.meta.env.BASE_URL + "Divanshu-Grover-Resume.pdf"} download>Download PDF</a>
        <button onClick={() => window.print()}>Print résumé</button>
      </footer>
    </main>
  );
}
