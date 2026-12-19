import { useEffect, useState } from "react";
import Resume from "./components/Resume";
import WorkPicker from "./components/WorkPicker";
import { useSelection } from "./selection";

const route = () => (window.location.hash === "#/work" ? "work" : "resume");

function App() {
  const [page, setPage] = useState(route);
  const selection = useSelection();
  useEffect(() => {
    const onHash = () => {
      setPage(route());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return page === "work" ? <WorkPicker selection={selection} /> : <Resume ids={selection.ids} />;
}

export default App;
