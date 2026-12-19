import Desktop from "./components/Desktop";
import Resume from "./components/Resume";

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export default function App() {
  const path = window.location.pathname.slice(base.length).replace(/\/+$/, "");
  if (path === "/resume") {
    document.title = "Divanshu Grover · Résumé";
    return <Resume />;
  }
  return <Desktop />;
}
