import { lazy, Suspense, useRef, useState } from "react";
import { TITLES, useRoute } from "../routes";
import { OpenSource, Overview, Recognition } from "./Panes";
import "../desktop.css";

const Company = lazy(() => import("./Company"));

// Phones: a toolbar and one page at a time. Other pages lead back to the home page.
export default function Phone() {
  // Pages portal their own toolbar actions into this slot.
  const [slot, setSlot] = useState(null);
  const content = useRef(null);
  const [path, go] = useRoute(content);

  const pane =
    path === "/screenpipe" ? <Suspense><Company role="screenpipe" slot={slot} /></Suspense>
    : path === "/mediar" ? <Suspense><Company role="mediar" slot={slot} /></Suspense>
    : path === "/recognition" ? <Recognition />
    : path === "/open-source" ? <OpenSource />
    : <Overview go={go} slot={slot} />;

  return (
    <div className="desktop">
      <div className="window" aria-label="Divanshu Grover portfolio">
        <main className="content" ref={content}>
          <div className="toolbar glass">
            {path !== "/" && (
              <button type="button" className="tb-btn tb-home" onClick={() => go("/")} aria-label="Back to home">
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12 4.5-5.5 5.5 5.5 5.5" /></svg>
              </button>
            )}
            <h1 className="tb-title">{TITLES[path]}</h1>
            <div className="tb-actions" ref={setSlot} />
          </div>
          <div className="pane" key={path}>
            {pane}
          </div>
        </main>
      </div>
    </div>
  );
}
