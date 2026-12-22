// Decides which URLs get a permanent "410 Gone" from proxy.ts.
//
// Why: the old WordPress site was hacked and had thousands of casino/pharma
// spam posts injected (e.g. /roobet-casino-2026-.../, plus a /feed/ for each).
// Google still has them queued. A 404 makes Google retry for weeks; a 410
// tells it the page is gone for good, so they drop out much faster.
//
// Real pages are never touched: every real URL on this site is either a
// known top-level section below or lives under /blog/, so any other
// single-segment path is old WordPress junk by definition.

// Top-level sections that exist on this site (app/ folders + static pages).
// Keep in sync with lib/static-routes.json when a new top-level page is added.
const VALID_TOP_LEVEL = new Set([
  "about-us",
  "admin",
  "api",
  "blog",
  "contact-us",
  "door-styles",
  "doors",
  "garage-doors",
  "grilles-shutters",
  "inspiration", // redirected to /blog/ by next.config.ts
  "products",
  "projects",
  "security-levels",
  "site-map",
  "thank-you",
  "trade",
  "windows",
]);

// Old WordPress/WooCommerce areas that have no equivalent here.
const GONE_PREFIXES = [
  "wp-admin",
  "wp-content",
  "wp-includes",
  "wp-json",
  "wp-login.php",
  "xmlrpc.php",
  "author",
  "category",
  "tag",
  "cart",
  "checkout",
  "checkout-2",
  "my-account",
  "shop",
  "product",
  "portfolio_category",
  "fusion_tb_category",
  "element_category",
  "slide-page",
  "security-specialist",
  "security",
  "feed",
  "comments",
];

export function isGonePath(pathname: string): boolean {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return false; // homepage

  const first = segments[0].toLowerCase();

  // Real root files: robots.txt, sitemap.xml, favicon.ico, llms.txt, icons...
  if (segments.length === 1 && /\.[a-z0-9]{2,5}$/i.test(first) && !first.startsWith("wp-") && first !== "xmlrpc.php") {
    return false;
  }

  if (GONE_PREFIXES.includes(first)) return true;
  if (segments.some((s) => s.toLowerCase().endsWith("__trashed"))) return true;

  // /anything/feed/ (WordPress RSS feed of a post or archive)
  if (segments[segments.length - 1].toLowerCase() === "feed") return true;

  // Any other top-level slug that is not a real section (the spam posts).
  if (!VALID_TOP_LEVEL.has(first)) return true;

  return false;
}
