"use client";

import { useEffect } from "react";

// The header's menu buttons are hash links used as JS triggers
// (href="#products-panel-trigger" / "#mobile-menu-trigger" /
// "#get-a-quote-trigger", see Header.tsx), and several galleries use bare
// href="#". SEO crawlers report those as separate URLs such as
// /thank-you/#mobile-menu-trigger. A browser never sends the #fragment to
// the server, so no .htaccess / Netlify / Vercel 301 can match them - the
// only place they can be removed is here, in the browser. replaceState
// swaps the URL to the clean one without a reload or a new history entry,
// so the visitor lands on e.g. /thank-you/ with no trailing #...
const TRIGGER_HASHES = new Set([
  "",
  "#products-panel-trigger",
  "#mobile-menu-trigger",
  "#get-a-quote-trigger",
]);

function stripTriggerHash() {
  const { href, hash, pathname, search } = window.location;
  // a bare trailing "#" leaves location.hash empty, so check href for it
  if (!href.includes("#") || !TRIGGER_HASHES.has(hash)) return;
  // keep Next.js's own router state, which it stores in history.state
  window.history.replaceState(window.history.state, "", pathname + search);
}

export default function HashCleanup() {
  useEffect(() => {
    stripTriggerHash();
    window.addEventListener("hashchange", stripTriggerHash);
    return () => window.removeEventListener("hashchange", stripTriggerHash);
  }, []);

  return null;
}
