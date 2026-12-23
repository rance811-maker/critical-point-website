// vinext writes prerendered pages to dist/server/prerendered-routes when
// prerendering is enabled via the Vite plugin. Copy them next to the static
// assets so any static host (Netlify, EdgeOne Pages) can serve dist/client.
import { cpSync, existsSync } from "node:fs";

const from = "dist/server/prerendered-routes";
const to = "dist/client";

if (!existsSync(from)) {
  console.error(`[copy-prerendered] ${from} not found — did vinext prerender run?`);
  process.exit(1);
}
cpSync(from, to, { recursive: true });
console.log(`[copy-prerendered] copied ${from} -> ${to}`);

// The company site is a set of finished static pages kept in site/ (see README).
// It goes in last, so it replaces the app's own home pages, 404, robots.txt and
// sitemap.xml. The /services pages built above stay as they are.
// This lives here, not in a separate build step, because every host runs this script.
const site = "site";
if (!existsSync(`${site}/index.html`)) {
  console.error(`[copy-prerendered] ${site}/index.html not found`);
  process.exit(1);
}
cpSync(site, to, { recursive: true });
console.log(`[copy-prerendered] copied ${site} -> ${to}`);
