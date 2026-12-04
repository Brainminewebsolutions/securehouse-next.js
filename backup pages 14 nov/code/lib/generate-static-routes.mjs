// Writes lib/static-routes.json: every public page route under app/, for
// app/sitemap.ts. Runs automatically before `npm run dev` / `npm run build`.
//
// app/sitemap.ts can't walk app/ itself: it's regenerated at runtime when a
// post is saved in /admin, and app/ doesn't exist inside Netlify's
// serverless functions.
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
    // these are route templates, not real URLs; app/sitemap.ts lists the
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
