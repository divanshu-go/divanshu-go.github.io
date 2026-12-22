import { createPortal } from "react-dom";
import yc from "../assets/yc.svg";
import githubIcon from "../assets/github.svg";
import { fmtMonth } from "../data";
import { itemsOf, prCount, workGroupsFor } from "../work";
import { COMPANIES } from "./Panes";

// A company page: header, then every piece of work grouped into chapters.
// Loaded on demand, since it pulls in the full work list.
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

export default function Company({ role, slot }) {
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

