// Writes lib/static-routes.json: every public page route under app/, for
// lib/sitemaps.ts. Runs automatically before `npm run dev` / `npm run build`.
//
// lib/sitemaps.ts can't walk app/ itself: it's regenerated at runtime when a
// post is saved in /admin, and app/ doesn't exist inside Netlify's
// serverless functions.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PAGE_MARKERS = new Set(["page.tsx", "page.ts", "page.jsx", "page.js"]);

function getPages(dir, basePath = "") {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const urls = [];

  if (entries.some((entry) => !entry.isDirectory() && PAGE_MARKERS.has(entry.name))) {
    urls.push(basePath || "/");
  }

  for (const entry of entries) {
    // Skip non-route directories, plus dynamic segments (e.g. "[slug]") -
    // these are route templates, not real URLs; lib/sitemaps.ts lists the
    // blog's dynamic pages from Supabase instead.
    if (
      !entry.isDirectory() ||
      entry.name.startsWith(".") ||
      entry.name.startsWith("_") ||
      entry.name === "api" ||
      entry.name === "admin" ||
      (entry.name.startsWith("[") && entry.name.endsWith("]"))
    ) {
      continue;
    }

    // Route groups like "(marketing)" don't appear in the URL.
    const isGroup = entry.name.startsWith("(") && entry.name.endsWith(")");
    urls.push(...getPages(path.join(dir, entry.name), isGroup ? basePath : `${basePath}/${entry.name}`));
  }

  return urls;
}

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const routes = getPages(path.join(root, "app")).sort();
const outFile = path.join(root, "lib", "static-routes.json");
const json = `${JSON.stringify(routes, null, 2)}\n`;

// Only touch the file when the list changed, so dev doesn't hot-reload for nothing.
if (!fs.existsSync(outFile) || fs.readFileSync(outFile, "utf8") !== json) {
  fs.writeFileSync(outFile, json);
}
console.log(`static-routes: ${routes.length} routes -> lib/static-routes.json`);

// lib/route-lastmod.json: the real last-modified date of each route, used as
// <lastmod> in the sitemap. It is the newest of: the last commit touching the
// route's page folder or its component folder, or today if either has
// uncommitted edits. Hosting providers build from a shallow clone with no
// usable history, so there (or without git) the committed file is kept.
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();

function writeLastModified() {
  if (git("rev-parse", "--is-shallow-repository") !== "false") return;
  const today = new Date().toISOString().slice(0, 10);
  const lastmod = {};
  for (const route of routes) {
    const segments = route.split("/").filter(Boolean);
    const sources = segments.length
      // ":(glob)" with a single * keeps /doors from picking up /doors/* pages.
      ? [`app${route}/page.tsx`, `:(glob)components${route}/*`]
      : ["app/page.tsx", "components/home"];
    const dirty = git("status", "--porcelain", "--", ...sources) !== "";
    const date = dirty ? today : git("log", "-1", "--format=%cs", "--", ...sources);
    if (date) lastmod[route] = date;
  }
  const file = path.join(root, "lib", "route-lastmod.json");
  const text = `${JSON.stringify(lastmod, null, 2)}\n`;
  if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== text) fs.writeFileSync(file, text);
  console.log(`static-routes: ${Object.keys(lastmod).length} dates -> lib/route-lastmod.json`);
}

try {
  writeLastModified();
} catch {
  console.log("static-routes: git history unavailable, keeping lib/route-lastmod.json");
}
