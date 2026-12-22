import type { NextConfig } from "next";

// Every external domain this site actually loads a resource from or embeds,
// confirmed by grepping app/ and components/ rather than guessed - listed
// once here so the CSP directives below stay readable and are easy to keep
// in sync if a new third-party script/embed is ever added.
const TAWK = "https://*.tawk.to";
const TAWK_WS = "wss://*.tawk.to";
const GTM = "https://www.googletagmanager.com";
const GA4 = "https://*.google-analytics.com";
const CLARITY = "https://*.clarity.ms";
const GOOGLE_FONTS_CSS = "https://fonts.googleapis.com";
const GOOGLE_FONTS_FILES = "https://fonts.gstatic.com";
const YOUTUBE = "https://www.youtube.com";

// CSP is production-only: Next.js dev mode's Fast Refresh relies on eval'd
// chunks and a dev-server websocket that a strict CSP would block, causing
// a blank page in local dev for no real security benefit (dev never faces
// real visitors). The other headers below are cheap and safe in both.
const isProd = process.env.NODE_ENV === "production";

const contentSecurityPolicy = [
  `default-src 'self'`,
  // 'unsafe-inline' is required, not optional here: this migration ports
  // Avada's markup verbatim, which means thousands of inline style={{}}
  // objects (CSP's style-src governs the style="" attribute they render as,
  // not just <style> tags) plus several legitimate inline bootstrap
  // <script> snippets (GTM, Clarity, Tawk.to) - see app/layout.tsx. A
  // nonce-based CSP would be more strict but needs per-request middleware,
  // a bigger change than this pass.
  `script-src 'self' 'unsafe-inline' ${GTM} ${CLARITY} ${TAWK}`,
  // Tawk.to injects its own <link rel="stylesheet"> for the widget CSS
  // (embed.tawk.to/.../min-widget.css) via JS after load - needs to be
  // allowed here the same as script-src/connect-src/frame-src already are,
  // or the widget renders unstyled the moment Tawk's own service is up.
  `style-src 'self' 'unsafe-inline' ${GOOGLE_FONTS_CSS} ${TAWK}`,
  `font-src 'self' data: ${GOOGLE_FONTS_FILES} ${TAWK}`,
  // Broad but real: this site's own uploaded images live under /legacy-
  // assets, plus the Tawk.to widget loads its own avatar/icon images from
  // its own CDN at runtime - `https:` covers that without hardcoding every
  // possible Tawk asset host.
  `img-src 'self' data: https:`,
  `connect-src 'self' ${TAWK} ${TAWK_WS} ${GTM} ${GA4} ${CLARITY}`,
  // The only <iframe> embeds anywhere on the site are YouTube product
  // videos (confirmed via grep) plus Tawk's own chat widget iframe.
  `frame-src ${YOUTUBE} ${TAWK}`,
  `object-src 'none'`,
  `base-uri 'self'`,
  // Modern equivalent of X-Frame-Options - kept as a second, separate
  // header below too for older browsers that don't read this directive.
  `frame-ancestors 'self'`,
].join("; ");

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.1.35"],

  // Canonicals/og:url across the site are written with a trailing slash
  // (see recent SEO pass) - this makes that the actual served URL instead
  // of 308-redirecting the slash version to a no-slash one.
  trailingSlash: true,

  // Admin image uploads go through a Server Action (app/admin/_actions/
  // posts.ts, which itself caps files at 4 MB). The default 1 MB body limit
  // would reject most photos. There are no other Server Actions on the
  // public site, so this doesn't widen anything else.
  experimental: {
    // Puts the (small) stylesheets in a <style> tag so they don't block the
    // first paint with an extra request.
    inlineCss: true,
    serverActions: {
      bodySizeLimit: "5mb",
    },
  },

  // Old-site URLs with no live equivalent on this site. Redirect rather than
  // let them 404 once this domain actually points here - preserves whatever
  // SEO value/inbound links still point at them by sending visitors
  // somewhere useful instead of a dead end.
  async redirects() {
    // Old WordPress URLs that were real content and still have a close match
    // here (Search Console "Not found (404)" report). 301 so the old links
    // and what Google knows about them carry over. Listed first: the first
    // matching rule wins, and /inspiration/:slug below would otherwise catch
    // the renamed posts. Everything else old (spam, /feed/, /category/...) is
    // answered with 410 by proxy.ts / lib/gone.ts.
    const legacy = (sources: string[], destination: string) =>
      sources.map((source) => ({ source, destination, permanent: true as const }));

    const legacyRedirects = [
      // Blog posts whose slug changed during the migration
      ...legacy(["/blog/curved-glass", "/inspiration/curved-glass"], "/blog/bespoke-curved-glass/"),
      ...legacy(["/blog/lead-glass", "/inspiration/lead-glass"], "/blog/lead-glass-doors/"),
      ...legacy(
        ["/blog/electric-garage-door-upgrade-for-smarter-safer-living"],
        "/blog/electric-garage-door-benefits-security-installation/",
      ),
      ...legacy(["/bespoke-garage-doors-add-value-to-your-home"], "/blog/bespoke-garage-doors-add-value-to-your-home/"),
      ...legacy(["/bespoke-doors-made-to-measure-door-solutions"], "/blog/bespoke-doors-made-to-measure-door-solutions/"),
      ...legacy(["/stable-doors-the-complete-guide-for-uk-homeowners"], "/blog/stable-doors-features-benefits-and-design-variations/"),
      // Old root-level pages -> current section pages
      ...legacy(
        ["/georgian-doors", "/security-specialist/georgian-doors"],
        "/door-styles/georgian-doors/",
      ),
      ...legacy(
        ["/victorian-doors", "/victorian-door-styles-elegance-and-security", "/victorian-front-doors-restore-elegance-timeless-charm"],
        "/door-styles/victorian-doors/",
      ),
      ...legacy(
        ["/industrial-style-doors", "/industrial-style-doors-for-modern-uk-homes"],
        "/doors/industrial-style-doors/",
      ),
      ...legacy(
        ["/communal-entrance-doors-securing-your-property-with-style", "/security-specialist/communal-entrance-doors"],
        "/doors/communal-entrance-doors/",
      ),
      ...legacy(
        ["/security-specialist/high-security-doors", "/highly-desirable-security-door-designs", "/doors/hsd-clon-1", "/burglar-proofing", "/are-door-security-bars-worth-the-investment", "/front-door-installation-5-top-tips", "/tips-for-securing-patio-door-to-ensure-home-safety"],
        "/doors/high-security-doors/",
      ),
      ...legacy(
        ["/hide-panic-room", "/whats-the-best-way-to-hide-a-panic-room-in-your-house"],
        "/doors/panic-room-doors/",
      ),
      ...legacy(
        [
          "/fire-rated-doors-fd30-fd60-fd90-and-fd120", "/how-long-should-a-fire-door-resist-fire",
          "/do-fire-doors-need-special-locks-and-handles", "/fire-doors-and-locks-and-handles-a-complete-safety-guide",
          "/how-to-properly-maintain-fire-doors-for-safety", "/do-all-commercial-buildings-require-fire-doors",
          "/how-to-choose-fire-doors-for-cold-storage-areas", "/what-is-the-impact-of-fire-doors-on-air-quality",
          "/do-decorative-elements-compromise-fire-door-functionality", "/the-fire-door-guide-installation-maintenance-and-inspections",
          "/how-to-retrofit-fire-doors-in-historic-buildings", "/fire-door-certification-explained-for-uk-property-owners",
          "/balancing-aesthetics-and-safety-fire-doors-in-uk-architectural-design",
          "/when-to-use-double-fire-doors-for-extra-protection",
        ],
        "/doors/fire-resistant-doors/",
      ),
      ...legacy(["/fire-door-training-requirements-for-uk-construction-teams"], "/blog/fire-door-installation/"),
      ...legacy(
        ["/security-specialist/security-grilles"],
        "/grilles-shutters/",
      ),
      ...legacy(
        ["/roller-shutters-london-secure-your-home-with-confidence", "/home-security-shutters-essential-for-uk-homes-in-2026", "/how-rain-deflectors-shield-home", "/rain-deflectors-shield", "/doors/commercial-security-shutters-london", "/doors/business-and-retail-protection-commercial-security-shutters-london"],
        "/grilles-shutters/security-shutters/",
      ),
      ...legacy(
        ["/security-specialist/high-security-windows", "/windows__trashed/high-security-steel-windows"],
        "/windows/high-security-steel-windows/",
      ),
      ...legacy(
        ["/side-hinged-garage-doors-installing-maintaining", "/installing-maintaining-side-hinged-garage-doors"],
        "/garage-doors/side-hinged-garage-doors/",
      ),
      ...legacy(
        ["/guide-on-garage-door-installation-from-secure-house", "/mews-garage-doors"],
        "/garage-doors/",
      ),
      ...legacy(
        ["/dutch-doors", "/high-end-steble-doors", "/replica-doors-trend-style-security-without-compromise", "/luxury-door-furniture-to-complete-the-look", "/door-furniture", "/anti-bacterial-door-handles", "/modern-doors-in-commercial-spaces-trends-and-design-inspirations", "/how-do-you-fit-an-external-door-frame", "/our-services"],
        "/doors/",
      ),
      // Old PDF brochures that still exist as a current file
      ...legacy(
        ["/wp-content/uploads/2025/02/RC3-Security-Roller-Shutters.pdf", "/wp-content/uploads/2015/05/Roller_Shutter_Systems.pdf"],
        "/pdfs/RC3_shutters_Secure_House.pdf",
      ),
    ];

    return [
      ...legacyRedirects,
      // The post sitemap was renamed.
      { source: "/post-sitemap.xml", destination: "/blogs-sitemap.xml", permanent: true },
      {
        // Old scraped URL for this page - the real, good content actually
        // lives at /door-styles/victorian-doors (different slug/family,
        // same page). The live WordPress site itself 301s this exact old
        // URL to an empty blog-style page instead - this redirect sends
        // visitors/search engines to the real content instead, which is
        // strictly better than what the live site currently does.
        source: "/doors/victorian-front-doors",
        destination: "/door-styles/victorian-doors",
        permanent: true,
      },
      {
        // All posts now live under /blog/ (the separate "inspiration"
        // section was merged into the blog). 301 every old URL so links
        // and search rankings carry over. Mirrored in .htaccess.
        source: "/inspiration/:slug",
        destination: "/blog/:slug/",
        permanent: true,
      },
      {
        // Arched doors page moved to its new slug. Mirrored in .htaccess.
        source: "/doors/arch-doors",
        destination: "/doors/arched-doors/",
        statusCode: 301,
      },
      {
        // Old WordPress address of the bespoke doors page. Mirrored in .htaccess.
        source: "/doors__trashed/bespoke-doors",
        destination: "/doors/bespoke-doors/",
        statusCode: 301,
      },
      {
        source: "/inspiration",
        destination: "/blog/",
        permanent: true,
      },
    ];
  },
  async headers() {
    const securityHeaders = [
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=()",
      },
      ...(isProd
        ? [{ key: "Content-Security-Policy", value: contentSecurityPolicy }]
        : []),
    ];

    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      // Files in public/ are not content-hashed. Fonts are never edited in place;
      // other assets get a long but not immutable cache.
      {
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/legacy-assets/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
      {
        // Admin dashboard: never cached by a browser/CDN, never indexed,
        // never framed (clickjacking), no referrer leaked to linked sites.
        // Listed after the site-wide rule so these values win.
        source: "/admin/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
    ];
  },
};

export default nextConfig;