import { readdirSync, mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, posix } from "node:path";
import { pathToFileURL } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import postcss from "postcss";
import tailwind from "tailwindcss";

const wiki = "https://rejean-mccormick.github.io/Omni-Wiki-Rejean-King-Klown/";
const escape = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");

function chapterLinks(route) {
  if (["/koali/", "/koali/en/"].includes(route)) return "";
  const chapters = [
    ["original", "Manifeste"], ["mythos", "Mythos"], ["initiation", "Initiation"],
    ["rituels", "Rituels"], ["anatomie", "Anatomie"], ["reperes", "Repères"]
  ];
  const links = chapters.map(([slug, label]) => {
    const href = "/koali/" + slug + "/";
    const current = route === href ? ' aria-current="page"' : route.startsWith(href) ? ' aria-current="location"' : "";
    return '<a href="' + href + '"' + current + '>' + label + '</a>';
  });
  return '<nav class="chapters" aria-label="Chapitres de Koali">' + links.join("") + '</nav>';
}

function documentFor(route, metadata, content) {
  const en = route === "/koali/en/";
  const home = en ? "/en.html" : "/";
  const language = en ? "/koali/" : "/koali/en/";
  const guide = route === "/koali/" || en;
  const title = metadata.title.includes("Koali") ? metadata.title : metadata.title + " — Koali";
  return `<!doctype html>
<html lang="${en ? "en" : "fr-CA"}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(metadata.description)}">
  <link rel="canonical" href="https://kk.uckk.org${route}">
  ${guide ? `<link rel="alternate" hreflang="fr-CA" href="https://kk.uckk.org/koali/">
  <link rel="alternate" hreflang="en" href="https://kk.uckk.org/koali/en/">` : ""}
  <link rel="icon" href="/assets/koa-favicon.png">
  <link rel="stylesheet" href="/style.css">
  <link rel="stylesheet" href="/koali/guide.css">
</head>
<body class="koali">
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="${home}"><img src="/assets/koa-favicon.png" width="38" height="38" alt=""><span>King Klown</span></a>
      <nav aria-label="${en ? "Guide" : "Guide Koali"}">
        <a href="${en ? "/koali/en/" : "/koali/"}">Koali</a>
        <a href="/koali/parcours/" hreflang="fr">${en ? "Paths (FR)" : "Parcours"}</a>
        <a href="/koali/anatomie/" hreflang="fr">${en ? "Anatomy (FR)" : "Anatomie"}</a>
        <a href="${wiki}${en ? "KK-en" : "KK-fr"}/">Omni-Wiki</a>
        <a href="${language}" hreflang="${en ? "fr" : "en"}">${en ? "FR" : guide ? "EN" : "Guide en anglais"}</a>
      </nav>
    </div>
  </header>
  <div class="wrap book">
    ${chapterLinks(route)}
    ${content}
  </div>
  <footer class="wrap koali-footer">
    <a href="${home}">King Klown</a>
    <a href="${wiki}Rejean-en/">${en ? "Technical documentation" : "Documentation technique (EN)"}</a>
    <a href="https://www.initkoa.org/evidence">${en ? "Evidence" : "Preuves publiques (EN)"}</a>
  </footer>
</body>
</html>`;
}

export async function buildKoali(root, output) {
  const source = join(root, "koali");
  const files = readdirSync(source, {recursive: true}).filter(f => posix.basename(f.replaceAll("\\", "/")) === "page.tsx");
  const routes = new Map();
  for (const file of files) {
    const route = "/koali/" + file.replaceAll("\\", "/").slice(0, -"page.tsx".length);
    const { default: Page, metadata } = await import(pathToFileURL(join(source, file)).href);
    const content = renderToStaticMarkup(createElement(Page));
    routes.set(route, documentFor(route, metadata, content));
  }
  const linked = new Set();
  for (const [route, html] of routes) {
    for (const [, href] of html.matchAll(/href="(\/[^"]*)"/g)) {
      const [path, fragment] = href.split('#');
      if (path === '/koali/guide.css') continue;
      const file = join(output, path === '/' ? 'index.html' : path);
      const target = routes.get(path);
      if (target) linked.add(path);
      else if (path.startsWith('/koali/') || !existsSync(file)) {
        throw new Error(`Broken link: ${route} → ${href}`);
      }
      if (fragment && !(target ?? readFileSync(file, 'utf8')).includes(`id="${fragment}"`)) {
        throw new Error(`Missing section: ${route} → ${href}`);
      }
    }
    const destination = join(output, route, "index.html");
    mkdirSync(dirname(destination), {recursive: true});
    writeFileSync(destination, html);
  }
  for (const route of routes.keys()) {
    if (!linked.has(route)) throw new Error("Unlinked Koali page: " + route);
  }
  const css = await postcss([tailwind({
    content: files.map(f => join(source, f).replaceAll("\\", "/")),
    theme: {extend: {fontFamily: {serif: ["var(--serif)"], sans: ["var(--sans)"]}}}
  })]).process(readFileSync(join(source, "guide.css"), "utf8"), {from: undefined});
  writeFileSync(join(output, "koali", "guide.css"), css.css);
  console.log(`Built and checked ${routes.size} Koali pages.`);
}
