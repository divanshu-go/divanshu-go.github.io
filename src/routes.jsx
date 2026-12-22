import { useEffect, useState } from "react";
import algora from "./assets/algora.png";
import mediar from "./assets/mediar.svg";
import screenpipe from "./assets/screenpipe.png";

export const base = import.meta.env.BASE_URL.replace(/\/$/, "");

const Icon = ({ d }) => (
  <svg className="sf" viewBox="0 0 20 20" aria-hidden="true">
    <path d={d} />
  </svg>
);

// Pages, in the order search lists them.
export const PANES = [
  { path: "/", label: "Overview", icon: <Icon d="M10 10a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4ZM4 16.4c.6-3 3-4.6 6-4.6s5.4 1.6 6 4.6" /> },
  { path: "/screenpipe", label: "screenpipe", img: screenpipe },
  { path: "/mediar", label: "Mediar", img: mediar },
  { path: "/recognition", label: "Recognition", img: algora },
  { path: "/open-source", label: "Elsewhere", icon: <Icon d="M6 4v12M6 9c0 2 1.5 3 3.5 3H12M14 6.5a2 2 0 1 0 0-.1M6 4a1.6 1.6 0 1 0 0 .1" /> },
];

export const TITLES = {
  "/": "Divanshu Grover",
  "/screenpipe": "screenpipe",
  "/mediar": "Mediar",
  "/recognition": "Recognition",
  "/open-source": "Open source elsewhere",
};

// The build prerenders each page to HTML, where there is no window; it sets the path here.
let serverPath = "/";
export const setServerPath = (p) => { serverPath = p; };

// The current path without the base, like "/" or "/screenpipe".
export const pathname = () =>
  typeof window === "undefined" ? serverPath : window.location.pathname.slice(base.length).replace(/\/+$/, "") || "/";

const currentPath = () => {
  const p = pathname();
  return TITLES[p] ? p : "/";
};

// Path routing with pushState. `scroller` is the element to scroll back to the top on navigation.
export function useRoute(scroller) {
  const [path, setPath] = useState(currentPath);

  const go = (to) => {
    if (to === "/resume") {
      window.location.href = base + "/resume";
      return;
    }
    window.history.pushState(null, "", base + (to === "/" ? "/" : to));
    setPath(currentPath());
    scroller.current?.scrollTo({ top: 0 });
  };

  useEffect(() => {
    const onPop = () => setPath(currentPath());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    document.title = path === "/" ? "Divanshu Grover · Software Engineer" : `${TITLES[path]} · Divanshu Grover`;
  }, [path]);

  return [path, go];
}
