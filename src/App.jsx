import { useSyncExternalStore } from "react";
import Resume from "./components/Resume";
import Phone from "./components/Phone";
import Site from "./components/Site";

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

// Phones get Phone; wider screens get Site.
const phone = window.matchMedia("(max-width: 760px)");
const subscribe = (cb) => {
  phone.addEventListener("change", cb);
  return () => phone.removeEventListener("change", cb);
};

export default function App() {
  const isPhone = useSyncExternalStore(subscribe, () => phone.matches);
  const path = window.location.pathname.slice(base.length).replace(/\/+$/, "");
  if (path === "/resume") {
    document.title = "Divanshu Grover · Resume";
    return <Resume />;
  }
  return isPhone ? <Phone /> : <Site />;
}
