// Build-time renderer: scripts/prerender.mjs turns each page into static HTML with this.
import { prerender } from "react-dom/static";
import App from "./App";
import { setServerPath } from "./routes";

async function once(path, phone) {
  setServerPath(path);
  const errors = [];
  const { prelude } = await prerender(<App phone={phone} />, {
    // Phone and desktop renders of a page use different prefixes for React's internal ids.
    identifierPrefix: phone ? "p" : "s",
    // Keep every section inline; split chunks would need scripts to reveal them.
    progressiveChunkSize: Infinity,
    onError: (e) => void errors.push(e),
  });
  // A failed part would quietly fall back to rendering in the browser; fail the build instead.
  if (errors.length) throw errors[0];
  return new Response(prelude).text();
}

// The first render of a page loads its lazy parts, and React writes those as
// placeholders that need scripts to fill. Rendering again, with them loaded, gives plain HTML.
export async function render(path, phone) {
  await once(path, phone);
  return once(path, phone);
}
