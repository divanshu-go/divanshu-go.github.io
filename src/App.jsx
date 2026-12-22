import { useSyncExternalStore } from "react";
import Resume from "./components/Resume";
import Phone from "./components/Phone";
import Site from "./components/Site";
import { pathname } from "./routes";

// Phones get Phone; wider screens get Site. The build prerenders both, and
// `phone` says which one this render is for.
export const PHONE_QUERY = "(max-width: 760px)";
const media = typeof window === "undefined" ? null : window.matchMedia(PHONE_QUERY);
const subscribe = (cb) => {
  media.addEventListener("change", cb);
  return () => media.removeEventListener("change", cb);
};

export default function App({ phone = false }) {
  const isPhone = useSyncExternalStore(subscribe, () => media.matches, () => phone);
  if (pathname() === "/resume") return <Resume />;
  return isPhone ? <Phone /> : <Site />;
}
