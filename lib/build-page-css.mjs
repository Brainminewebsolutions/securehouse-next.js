// Builds a trimmed copy of the 1 MB Avada stylesheet for the High Security,
// Communal Entrance and Bespoke door pages, written to
// public/legacy-assets/page-css/. Run it after changing markup or class names
// on those pages, or in the shared header, footer or quote panel:
//   npm run build && npm run page-css
// then commit the CSS files. (It reads the prerendered HTML from .next/.)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { transform } from "lightningcss";
import { PurgeCSS } from "purgecss";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = "public/legacy-assets/uploads/fusion-styles/3978f22170001630860f0711fbc80184.min.css";
const PAGES = ["high-security-doors", "communal-entrance-doors", "bespoke-doors"];
const outDir = path.join(root, "public", "legacy-assets", "page-css");
// Font and image urls in the source are root-relative or relative to its folder.
// The source has a stray top-level "}". A browser folds it into the following
// rule and drops that rule, so do the same; the CSS parser here would reject it.
function dropStrayBraces(css) {
  const skip = /\/\*[^]*?\*\/|"(?:\x5c[^]|[^"\x5c])*"|'(?:\x5c[^]|[^'\x5c])*'|[{}]/g;
  let depth = 0;
  let kept = "";
  let from = 0;
  let dropping = false;
  for (let m = skip.exec(css); m; m = skip.exec(css)) {
    if (m[0] === "{") depth++;
    else if (m[0] === "}") {
      if (depth === 0) {
        if (!dropping) kept += css.slice(from, m.index);
        dropping = true;
      } else if (--depth === 0 && dropping) {
        dropping = false;
        from = skip.lastIndex;
      }
    }
  }
  return dropping ? kept : kept + css.slice(from);
}

const sourceCss = dropStrayBraces(fs.readFileSync(path.join(root, SOURCE), "utf8"))
  // Only relative urls: the quote is excluded so the optional group cannot match empty.
  .replace(/url\((["']?)(?!["'/]|data:|https?:|#)/g, "url($1/legacy-assets/uploads/fusion-styles/");

fs.mkdirSync(outDir, { recursive: true });
// Added to every trimmed sheet.
const OVERRIDES = `
/* The theme taupe (#847b73) is 4.1:1 against white text; this passes WCAG AA. */
:root { --awb-color5: #746c65; }
/* Skip style and layout work for sections until they are near the screen. */
.post-content > .fusion-fullwidth:nth-child(n+6),
.post-content > .fusion-container-anchor,
.post-content > section,
.fusion-tb-footer {
  content-visibility: auto;
  contain-intrinsic-size: auto 600px;
}
`;
// PurgeCSS globs need forward slashes, also on Windows.
const glob = (file) => path.join(root, file).split(path.sep).join("/");

for (const slug of PAGES) {
  const html = path.join(root, ".next", "server", "app", "doors", `${slug}.html`);
  if (!fs.existsSync(html)) throw new Error(`${html} not found - run "npm run build" first`);
  const [result] = await new PurgeCSS().purge({
    content: [
      // The rendered markup, without scripts (their data would keep unused rules).
      { raw: fs.readFileSync(html, "utf8").replace(/<script[^]*?<\x2fscript>/g, ""), extension: "html" },
      // Client code that adds classes after the page has loaded.
      glob("components/*.tsx"),
      glob("components/doors/high-security-doors/GalleryGrid.tsx"),
      glob("app/layout.tsx"),
    ],
    css: [{ raw: sourceCss }],
    keyframes: true,
    // Tailored to Avada class names, which use letters, digits, "-" and "_".
    defaultExtractor: (text) => text.match(/[A-Za-z0-9_-]+/g) ?? [],
    safelist: {
      standard: ["in", "active", "collapse", "collapsing", "collapsed", "hover", "open", "show", "scroll-revealed"],
      greedy: [/lenis/, /sticky/, /scroll-section/, /swiper/, /gallery/, /current/, /expanded/],
    },
  });
  // app/fonts.css already self-hosts these two families (one variable file
  // each). The theme's per-weight copies override it, adding requests and a
  // late text reflow.
  const css = result.css
    .replace(/@font-face\s*\{[^}]*\}/g, (face) =>
      /(Montserrat|Playfair Display)/.test(face) && /font-style:\s*normal/.test(face) ? "" : face,
    )
    .replace(/@font-face\s*\{(?![^}]*font-display)/g, "@font-face{font-display:swap;");
  const { code } = transform({
    filename: `${slug}.css`,
    code: Buffer.from(css + OVERRIDES),
    minify: true,
    errorRecovery: true,
  });
  fs.writeFileSync(path.join(outDir, `${slug}.css`), code);
  console.log(`page-css: ${slug} ${(sourceCss.length / 1024).toFixed(0)} KB -> ${(code.length / 1024).toFixed(0)} KB`);
}
