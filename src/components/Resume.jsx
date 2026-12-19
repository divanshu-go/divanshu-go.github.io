import "../App.css";
import portrait from "../assets/divanshu-grover.jpg";

const Rule = ({ className = "" }) => (
  <div className={`h-px w-full bg-ink/25 ${className}`} />
);

const SectionLabel = ({ children, num }) => (
  <div className="flex items-baseline gap-3 mb-4">
    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-crimson">
      §{num}
    </span>
    <h2 className="font-display italic text-2xl md:text-3xl leading-none text-ink">
      {children}
    </h2>
    <div className="flex-1 h-px bg-ink/20 translate-y-[-4px] ml-2" />
  </div>
);

export default function Resume() {
  return (
    <div
      className="min-h-screen bg-paper text-ink font-serif"
      data-testid="resume-root"
    >
      <div className="fixed bottom-6 right-6 z-50 no-print">
        <button
          type="button"
          data-testid="print-btn"
          onClick={() => window.print()}
          className="group flex items-center gap-2 bg-ink text-paper px-5 py-3 rounded-full font-mono text-[11px] tracking-wider uppercase hover:bg-crimson transition-colors duration-300 shadow-lg"
        >
          <span>Print / Save PDF</span>
          <span className="group-hover:translate-x-1 transition-transform">
            →
          </span>
        </button>
      </div>

      <div className="mx-auto max-w-[880px] px-6 md:px-14 py-10 md:py-16 resume-sheet">
        <header className="mb-10" data-testid="masthead">
          <Rule />
          <div className="flex items-center justify-between gap-3 py-5 print:py-2">
            <h1
              className="font-display text-[clamp(2.5rem,11vw,4rem)] md:text-[112px] leading-[0.85] tracking-tight text-ink"
              data-testid="name-heading"
            >
              Divanshu
              <br />
              <span className="italic text-crimson">Grover.</span>
            </h1>
            <img
              src={portrait}
              alt="Portrait of Divanshu Grover"
              width="459"
              height="459"
              className="h-auto w-[24%] max-w-40 shrink-0 rounded-sm print:w-16"
            />
          </div>
          <Rule />
          <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-6 pt-5">
            <p className="font-serif text-[15px] leading-relaxed text-ink/85 max-w-[52ch]">
              Divanshu Grover is a software engineer at screenpipe (YC S26), an open-
              source tool that gives AI agents access to screen and audio activity
              captured on a user’s computer. He works on its Rust core and its Windows and
              macOS builds. Previously, at Mediar, he built crash recovery for an MCP
              server and packaged a Windows automation tool for npm. He has completed 56
              paid open-source bounties across four projects.
            </p>
            <div className="font-mono text-[11px] leading-relaxed text-ink/75 space-y-1">
              <div className="no-print">
                <a
                  href={import.meta.env.BASE_URL + "Divanshu-Grover-Resume.pdf"}
                  download
                  className="text-crimson underline underline-offset-2"
                >
                  Download résumé (PDF)
                </a>
              </div>
              <div data-testid="contact-email">
                <span className="text-ink/40">↳ </span>
                <a
                  href="mailto:divanshugrover2009@gmail.com"
                  className="hover:text-crimson"
                >
                  divanshugrover2009@gmail.com
                </a>
              </div>
              <div data-testid="contact-github">
                <span className="text-ink/40">↳ </span>
                <a
                  href="https://github.com/divanshu-go"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-crimson"
                >
                  github.com/divanshu-go
                </a>
              </div>
              <div data-testid="contact-algora">
                <span className="text-ink/40">↳ </span>
                <a
                  href="https://algora.io/divanshu-go"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-crimson"
                >
                  algora.io/divanshu-go
                </a>
              </div>
              <div data-testid="contact-linkedin">
                <span className="text-ink/40">↳ </span>
                <a
                  href="https://www.linkedin.com/in/divanshu-go/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-crimson"
                >
                  linkedin.com/in/divanshu-go
                </a>
              </div>
            </div>
          </div>
        </header>

        <section className="mb-12" data-testid="section-experience">
          <SectionLabel num="01">Experience</SectionLabel>

          <article
            className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4 md:gap-8 py-5 border-b border-ink/20"
            data-testid="job-screenpipe"
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-crimson">
                Mar 2026 — Present
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50 mt-1">
                San Francisco, CA
              </div>
            </div>
            <div>
              <h3 className="font-display text-2xl italic text-ink leading-tight">
                Software Engineer
              </h3>
              <div className="font-serif text-[14px] text-ink/70 mt-0.5">
                <a
                  href="https://github.com/screenpipe/screenpipe"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-crimson underline decoration-ink/30 underline-offset-2"
                >
                  screenpipe
                </a>{" "}
                <span className="font-mono text-[10px] text-ink/40">
                  (YC S26)
                </span>
              </div>
              <p className="font-serif text-[13.5px] leading-relaxed text-ink/85 mt-2">
                Contribute to the Rust core and cross-platform builds for
                screenpipe, an open-source tool that gives AI agents access to
                screen and audio activity captured locally on a user’s computer.
              </p>
            </div>
          </article>

          <article
            className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4 md:gap-8 py-5"
            data-testid="job-mediar"
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-crimson">
                Jan 2025 — Feb 2026
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50 mt-1">
                San Francisco, CA
              </div>
            </div>
            <div>
              <h3 className="font-display text-2xl italic text-ink leading-tight">
                Open Source Developer
              </h3>
              <div className="font-serif text-[14px] text-ink/70 mt-0.5">
                Mediar, Inc.
              </div>
              <p className="font-serif text-[13.5px] leading-relaxed text-ink/85 mt-2">
                Built a wrapper that restarts the MCP server after a crash.
                Updated Windows ARM64 builds to link the C runtime statically
                and packaged <em>terminator-cli</em> for npm. Shipped changes
                across Rust, TypeScript, and Python.
              </p>
            </div>
          </article>
        </section>

        <section className="mb-12">
          <SectionLabel num="02">Selected work</SectionLabel>
          <h3 className="font-display italic text-2xl">
            <a className="underline decoration-ink/30 underline-offset-4 hover:text-crimson" href="https://github.com/divanshu-go/sparegrid">Sparegrid</a>
          </h3>
          <p className="font-serif text-[15px] leading-relaxed mt-2">
            Built the React site for a marketplace for running embedding jobs on
            idle GPUs. Added browser smoke tests, pull request previews, and
            production release checks for Cloudflare Pages.
          </p>
          <h3 className="font-display italic text-2xl mt-5">
            <a className="underline decoration-ink/30 underline-offset-4 hover:text-crimson" href="https://algora.io/divanshu-go">Open-source contributions</a>
          </h3>
          <p className="font-serif text-[15px] leading-relaxed mt-2">
            Solved 56 paid bounties across four projects, earning $4,617 through
            Algora. Received a further $7,050 through GitHub Sponsors.
          </p>
        </section>

        <section className="mb-12" data-testid="section-stack">
          <SectionLabel num="03">Stack &amp; Availability</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-ink/40 pt-6">
            <div>
              <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink/50 mb-2">
                Primary
              </div>
              <div className="font-display italic text-2xl text-ink leading-tight">
                Rust · Go
                <br />
                TypeScript · Python
              </div>
            </div>
            <div>
              <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink/50 mb-2">
                Craft
              </div>
              <div className="font-serif text-[13.5px] text-ink/85 leading-relaxed">
                Cross-platform builds (Windows ARM64, macOS, Linux), MCP servers,
                CLI &amp; SDK ergonomics, release optimisation, developer tooling.
              </div>
            </div>
            <div>
              <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink/50 mb-2">
                Now
              </div>
              <div className="font-serif text-[13.5px] text-ink/85 leading-relaxed">
                Based in Jaipur, India. Interested in software engineering roles
                at YC companies building developer tools or AI infrastructure.
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
