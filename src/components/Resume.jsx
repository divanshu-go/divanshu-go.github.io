import "../App.css";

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
          <div className="pt-6 pb-2">
            <h1
              className="font-display text-[64px] md:text-[112px] leading-[0.85] tracking-tight text-ink"
              data-testid="name-heading"
            >
              Divanshu
              <br />
              <span className="italic text-crimson">Grover.</span>
            </h1>
          </div>
          <Rule />
          <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-6 pt-5">
            <p className="font-serif text-[15px] leading-relaxed text-ink/85 max-w-[52ch]">
              <span className="font-display italic text-lg">A keen gopher.</span>{" "}
              Software Engineer at{" "}
              <em className="not-italic underline decoration-crimson decoration-2 underline-offset-4">
                screenpipe
              </em>
              , shipping Rust for the open-source world — with detours through Go,
              TypeScript and Python.
            </p>
            <div className="font-mono text-[11px] leading-relaxed text-ink/75 space-y-1">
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
                  href="https://linkedin.com/in/divanshu-grover"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-crimson"
                >
                  linkedin.com/in/divanshu-grover
                </a>
              </div>
            </div>
          </div>
        </header>

        <section className="mb-12" data-testid="stats-bar">
          <div className="border-y-2 border-ink py-6">
            <div className="text-center pb-5 border-b border-ink/20 mb-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/60 mb-2">
                Total OSS Earnings
              </div>
              <div
                className="font-display text-6xl md:text-8xl text-crimson leading-none tracking-tight"
                data-testid="stat-total"
              >
                $11,667
              </div>
              <div className="font-serif italic text-[13px] text-ink/70 mt-3">
                — earned shipping open-source, one merge at a time.
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <div
                className="border-r border-ink/20 pr-4"
                data-testid="stat-bounties-block"
              >
                <div className="font-display text-3xl md:text-4xl text-ink leading-none">
                  $4,617
                </div>
                <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink/60 mt-2">
                  Algora Bounties
                </div>
                <div className="font-serif text-[12px] text-ink/70 mt-1 italic">
                  56 solved · 4 projects
                </div>
              </div>
              <div
                className="md:border-r border-ink/20 pr-4"
                data-testid="stat-sponsors-block"
              >
                <div className="font-display text-3xl md:text-4xl text-ink leading-none">
                  $7,050
                </div>
                <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink/60 mt-2">
                  GitHub Sponsors
                </div>
                <div className="font-serif text-[12px] text-ink/70 mt-1 italic">
                  13× one-time · @louis030195
                </div>
              </div>
              <div
                className="col-span-2 md:col-span-1"
                data-testid="stat-projects-block"
              >
                <div className="font-display text-3xl md:text-4xl text-ink leading-none">
                  07+
                </div>
                <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink/60 mt-2">
                  OSS Projects Shipped
                </div>
                <div className="font-serif text-[12px] text-ink/70 mt-1 italic">
                  screenpipe · terminator · nushell …
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12" data-testid="section-summary">
          <SectionLabel num="01">The story so far</SectionLabel>
          <div className="md:columns-2 md:gap-10 md:column-rule column-body">
            <p className="font-serif text-[15px] leading-[1.75] text-ink/90 first-letter-drop">
              A self-taught engineer from Jaipur, India — deeply invested in the
              craft of open-source software. My work lives at the seam between
              systems programming and product: writing Rust that ships to Windows
              and macOS, taming CLIs, and stitching together the plumbing that
              makes real developer tools feel effortless.
            </p>
            <p className="font-serif text-[15px] leading-[1.75] text-ink/90 mt-4 md:mt-0">
              Currently a Software Engineer at <em>screenpipe</em> (YC S26),
              building the context-layer for AI agents in Rust. Previously with{" "}
              <em>Mediar, Inc.</em>, where I earned my stripes shipping features
              to <em>terminator</em> — a Playwright-for-Windows in Rust —
              alongside <em>mediar-app</em>. Backed on GitHub by{" "}
              <em>@louis030195</em> with{" "}
              <span className="text-crimson font-medium">$7,050</span> across 13
              one-time sponsorships since Dec&nbsp;2025.
            </p>
          </div>
        </section>

        <section className="mb-12" data-testid="section-experience">
          <SectionLabel num="02">Experience</SectionLabel>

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
                  (YC S26 · 19.8k ★)
                </span>
              </div>
              <p className="font-serif text-[13.5px] leading-relaxed text-ink/85 mt-2">
                Building the best open-source product — a 24/7 local, private
                context layer that records what you see, say &amp; hear and pipes
                it into AI agents. Contributing across the Rust core,
                cross-platform build pipeline, and DX.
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
                Shipped Rust across <em>terminator</em> (a Playwright for Windows,
                1.6k ★) and <em>mediar-app</em>: statically-linked CRT for
                Windows ARM64, MCP-server crash-restart wrapper, release-binary
                optimisation, npm packaging for{" "}
                <span className="font-mono text-[12px]">terminator-cli</span>, and
                installer/UX polish. Contributed across Rust, TypeScript and
                Python.
              </p>
            </div>
          </article>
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
                Deep in the Rust core at{" "}
                <em>
                  <a
                    href="https://github.com/screenpipe/screenpipe"
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-crimson decoration-2 underline-offset-2 hover:text-crimson"
                  >
                    screenpipe
                  </a>
                </em>{" "}
                — open to collaborate on ambitious open-source infra.
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
