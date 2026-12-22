// Runs after both Vite builds. Writes every page as static HTML so text and images show
// before any JavaScript runs; main.jsx then hydrates it. Most pages are prerendered for
// both layouts, each inside a <template> so the browser fetches nothing from it; a tiny
// inline script copies in the one that fits the screen as soon as the parser reaches it.
// (A copy, not a move: video moved out of a template never loads its source.)
// GitHub Pages serves 404.html for any other path; that one stays an empty shell.
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { render } from "../dist-ssr/entry-server.js";

const template = readFileSync("dist/index.html", "utf8");
copyFileSync("dist/index.html", "dist/404.html");

const TITLE = "Divanshu Grover";
const pages = {
  "/": `${TITLE} · Software Engineer`,
  "/screenpipe": `screenpipe · ${TITLE}`,
  "/mediar": `Mediar · ${TITLE}`,
  "/recognition": `Recognition · ${TITLE}`,
  "/open-source": `Open source elsewhere · ${TITLE}`,
  "/resume": `Resume · ${TITLE}`,
};

const show = (html) => `<div data-layout style="display:contents">${html}</div>`;
const tpl = (layout, html) => `<template data-layout="${layout}">${html}</template>`;
const choose =
  "<script>(()=>{const r=document.currentScript.parentNode,p=matchMedia('(max-width: 760px)').matches," +
  "d=document.createElement('div');d.setAttribute('data-layout','');d.style.display='contents';" +
  "d.append(document.importNode(r.querySelector(`template[data-layout=${p?'phone':'site'}]`).content,true));r.replaceChildren(d)})()</script>";

for (const [path, title] of Object.entries(pages)) {
  const body =
    path === "/resume"
      ? show(await render(path, false))
      : tpl("phone", await render(path, true)) + tpl("site", await render(path, false)) + choose;
  const html = template
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  const dir = path === "/" ? "dist" : `dist${path}`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/index.html`, html);
}

rmSync("dist-ssr", { recursive: true, force: true });
console.log(`prerendered ${Object.keys(pages).length} pages`);
