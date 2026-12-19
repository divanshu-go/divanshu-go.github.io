// GitHub Pages serves files, not routes: give each client-side route its own
// copy of index.html so /resume and /work load directly, and use it as the 404
// fallback for anything else.
import { copyFileSync, mkdirSync } from "node:fs";

for (const route of ["resume", "work", "screenpipe", "mediar", "recognition", "open-source"]) {
  mkdirSync(`dist/${route}`, { recursive: true });
  copyFileSync("dist/index.html", `dist/${route}/index.html`);
}
copyFileSync("dist/index.html", "dist/404.html");
