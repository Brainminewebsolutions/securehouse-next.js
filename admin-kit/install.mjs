#!/usr/bin/env node
// Admin Kit installer. Copies admin-kit/files into another Next.js project,
// rebrands it, and prints the remaining manual steps.
//
//   node admin-kit/install.mjs --target ../my-site --name "Acme" \
//        --domain acme.com --logo /acme-logo.png [--no-leads] [--no-reference] [--force] [--dry-run]
//
// It never overwrites an existing file unless --force is passed, and it
// never edits next.config.ts / app/layout.tsx / .env (those are merged by
// hand or by your AI agent, see AI-INSTALL-GUIDE.md section 4).
import { readdirSync, statSync, mkdirSync, copyFileSync, readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { join, dirname, resolve, relative, extname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const SRC = join(here, "files");

const args = process.argv.slice(2);
const flag = (n) => args.includes(`--${n}`);
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };

const target = opt("target");
const name = opt("name");
const domain = opt("domain");
const logo = opt("logo", "/admin-logo.png");
if (!target || !name || !domain) {
  console.error('Usage: node admin-kit/install.mjs --target <project dir> --name "Site Name" --domain example.com [--logo /logo.png] [--no-leads] [--no-reference] [--force] [--dry-run]');
  process.exit(1);
}
const dest = resolve(target);
if (!existsSync(join(dest, "package.json"))) { console.error(`No package.json in ${dest}. Is --target a Next.js project root?`); process.exit(1); }
const dry = flag("dry-run"), force = flag("force");

// Only these are rebranded. Order matters (longest first).
const replacements = [
  ["/secure-house-logo-white.png", logo],
  ["secure-house\\.co\\.uk", domain.replace(/\./g, "\\.")],
  ["secure-house.co.uk", domain],
  ["securehouseadmin07", "adminuser"],
  ["Secure House", name],
];
const textExt = new Set([".ts", ".tsx", ".mts", ".css", ".sql", ".md", ".txt", ".mjs"]);

// Files that belong to the optional Leads feature.
const leadsPaths = ["app/admin/(panel)/leads", "app/admin/_actions/leads.ts"];
const skipLeads = flag("no-leads");
const skipRef = flag("no-reference");

const copied = [], skipped = [];
function walk(dir) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    if (statSync(p).isDirectory()) walk(p); else place(p);
  }
}
function place(p) {
  const rel = relative(SRC, p).split("\\").join("/");
  if (rel.startsWith("snippets/") || rel.startsWith("public/")) return; // handled separately
  if (skipRef && rel.startsWith("reference/")) return;
  if (skipLeads && leadsPaths.some((l) => rel.startsWith(l))) return;
  // Reference files land in <target>/admin-kit-reference/ so they never collide.
  const outRel = rel.startsWith("reference/") ? "admin-kit-reference/" + rel.slice("reference/".length) : rel;
  const out = join(dest, outRel);
  if (existsSync(out) && !force) { skipped.push(outRel); return; }
  copied.push(outRel);
  if (dry) return;
  mkdirSync(dirname(out), { recursive: true });
  if (textExt.has(extname(p))) {
    let t = readFileSync(p, "utf8");
    for (const [a, b] of replacements) t = t.split(a).join(b);
    writeFileSync(out, t);
  } else copyFileSync(p, out);
}
walk(SRC);

// Default placeholder logo only if the caller did not point at their own.
if (logo === "/admin-logo.png" && !dry) {
  const lp = join(dest, "public", "admin-logo.png");
  if (!existsSync(lp)) { mkdirSync(dirname(lp), { recursive: true }); copyFileSync(join(SRC, "public", "secure-house-logo-white.png"), lp); }
}
if (skipLeads) console.log("Leads feature skipped. Remove the Leads nav link in app/admin/(panel)/NavLinks.tsx and the leads queries in app/admin/(panel)/page.tsx.");

console.log(`\n${dry ? "[dry run] would copy" : "Copied"} ${copied.length} files into ${dest}`);
if (skipped.length) console.log(`Skipped ${skipped.length} existing files (use --force to overwrite):\n  ` + skipped.join("\n  "));
console.log("\nNext: follow AI-INSTALL-GUIDE.md section 4 (dependencies, next.config, layout, env, Supabase SQL, first admin).");
