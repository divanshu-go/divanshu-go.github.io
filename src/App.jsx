import Portfolio from "./components/Portfolio";
import Resume from "./components/Resume";
import WorkArchive from "./components/WorkArchive";

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

function page() {
  // Old links used #/work; send them to the archive.
  if (window.location.hash === "#/work") {
    window.history.replaceState(null, "", `${base}/work`);
  }
  const path = window.location.pathname.slice(base.length).replace(/\/+$/, "");
  if (path === "/resume") {
    document.title = "Divanshu Grover · Résumé";
    return <Resume />;
  }
  if (path === "/work") {
    document.title = "Divanshu Grover · All work";
    return <WorkArchive />;
  }
  return <Portfolio />;
}

export default function App() {
  return page();
}
