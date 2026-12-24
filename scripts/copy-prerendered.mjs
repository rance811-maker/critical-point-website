// vinext writes prerendered pages to dist/server/prerendered-routes when
// prerendering is enabled via the Vite plugin. Copy them next to the static
// assets so any static host (Netlify, EdgeOne Pages) can serve dist/client.
import { cpSync, existsSync, rmSync } from "node:fs";

const from = "dist/server/prerendered-routes";
const to = "dist/client";

if (!existsSync(from)) {
  console.error(`[copy-prerendered] ${from} not found — did vinext prerender run?`);
  process.exit(1);
}
// The .rsc payloads are left out: every page the app prerenders is replaced by
// site/ below, and the payloads would keep the retired pages readable.
cpSync(from, to, { recursive: true, filter: (file) => !file.endsWith(".rsc") });
console.log(`[copy-prerendered] copied ${from} -> ${to}`);

// The company site is a set of finished static pages kept in site/ (see README).
// It goes in last, so it replaces the app's own home pages, 404, robots.txt and
// sitemap.xml. The retired /services pages are replaced by redirect pages.
// This lives here, not in a separate build step, because every host runs this script.
const site = "site";
if (!existsSync(`${site}/index.html`)) {
  console.error(`[copy-prerendered] ${site}/index.html not found`);
  process.exit(1);
}
cpSync(site, to, { recursive: true });
console.log(`[copy-prerendered] copied ${site} -> ${to}`);

// Every page of the app is retired, so nothing uses its scripts and styles any more.
// Left in place, they would keep the former pages' text readable by address.
rmSync(`${to}/_next`, { recursive: true, force: true });
console.log(`[copy-prerendered] removed ${to}/_next`);
