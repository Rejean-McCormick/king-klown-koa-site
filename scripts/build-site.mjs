import { copyFileSync, existsSync, mkdirSync, realpathSync, rmSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildKoali } from "./build-koali.mjs";

const root = realpathSync(fileURLToPath(new URL("../", import.meta.url)));
const output = join(root, "dist");
const publicFiles = [
  "index.html",
  "en.html",
  "kin-city.html",
  "kin-city-en.html",
  "assets/kin-city/ville.webp",
  "assets/kin-city/place.webp",
  "assets/kin-city/observatoire.webp",
  "assets/kin-city/biblio.webp",
  "assets/kin-city/avenue.webp",
  "etherisme.html",
  "etherism.html",
  "etherisme.css",
  "style.css",
  "app.js",
  "catalogue.js",
  "catalogue-en.js",
  "site-copy-fr.js",
  "site-copy-en.js",
  "assets/koa-favicon.png",
  "assets/king-klown-atelier.webp",
  "assets/ksm-news-evidence.png",
  "assets/ksm-ekole.png",
  "demos/explorateur.html",
  "demos/workflow-studio.html",
  "demos/wormhole.html",
];

for (const file of publicFiles) {
  if (!statSync(join(root, file)).isFile()) throw new Error(`Expected a file: ${file}`);
}

if (existsSync(output) && realpathSync(output) !== output) {
  throw new Error("The build output must be the dist directory inside the repository.");
}
rmSync(output, { recursive: true, force: true });

for (const file of publicFiles) {
  const destination = join(output, file);
  mkdirSync(dirname(destination), { recursive: true });
  copyFileSync(join(root, file), destination);
}

await buildKoali(root, output);
console.log(`Built ${publicFiles.length} public files and the Koali guide in dist/.`);
