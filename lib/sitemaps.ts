import "server-only";
import { countPublishedPosts, getPublishedSlugs, SITE_URL } from "@/lib/posts";
import staticRoutes from "@/lib/static-routes.json";
import routeLastModified from "@/lib/route-lastmod.json";
import highSecurityGallery from "@/lib/high-security-gallery.json";
import { POSTS_PER_PAGE } from "@/app/blog/BlogIndex";

// Data and XML for the three sitemaps:
//   /sitemap.xml        index of the two below
//   /pages-sitemap.xml  every page, including the /blog/ listing pages
//   /blogs-sitemap.xml  every published blog post
// All three are refreshed as soon as a post is saved or deleted in /admin
// (revalidatePath in app/admin/_actions/posts.ts), hourly otherwise.

export type SitemapEntry = { url: string; lastModified?: string; images?: string[] };

// Real pages that shouldn't be indexed: /thank-you/ is only reached after
// submitting a form, so it's no use to searchers.
const EXCLUDED_ROUTES = new Set(["/thank-you"]);

// Pages on other subdomains of the site. Google only accepts these if the
// Search Console property covers the subdomain too (a Domain property does).
const EXTERNAL_PAGES = ["https://gallery.secure-house.co.uk/"];

export function newest(dates: (string | undefined)[]) {
  return dates.filter((d): d is string => !!d).sort().at(-1);
}

export async function getBlogEntries(): Promise<SitemapEntry[]> {
  const posts = await getPublishedSlugs("blog");
  return posts
    .filter((post) => !post.noindex) // "noindex" in the admin keeps a post out
    .map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}/`,
      lastModified: new Date(post.updated_at).toISOString(),
    }))
    .sort((a, b) => b.lastModified.localeCompare(a.lastModified));
}

// The page list comes from lib/static-routes.json, written by
// lib/generate-static-routes.mjs before every dev/build - app/ itself can't
// be read here because it doesn't exist inside Netlify's functions.
export async function getPageEntries(): Promise<SitemapEntry[]> {
  const dates: Record<string, string> = routeLastModified;
  // The blog listing changes when the newest post does.
  const newestPost = newest((await getBlogEntries()).map((post) => post.lastModified));

  const pages = staticRoutes
    .filter((route) => !EXCLUDED_ROUTES.has(route))
    .map((route) => ({
      url: `${SITE_URL}${route}${route.endsWith("/") ? "" : "/"}`,
      lastModified: route === "/blog" ? newest([dates[route], newestPost?.slice(0, 10)]) : dates[route],
      // Only the first batch of this gallery is in the page HTML, so every
      // photo is listed here for image search.
      images:
        route === "/doors/high-security-doors"
          ? highSecurityGallery.map((photo) => `${SITE_URL}${photo.href}`)
          : undefined,
    }));

  // /blog/page/[page] isn't in static-routes.json; page 1 is /blog/ itself.
  const totalPages = Math.ceil((await countPublishedPosts()) / POSTS_PER_PAGE);
  const listingPages = Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => ({
    url: `${SITE_URL}/blog/page/${i + 2}/`,
    lastModified: newestPost,
  }));

  const external = EXTERNAL_PAGES.map((url) => ({ url }));

  return [...pages, ...external, ...listingPages];
}

function escapeXml(value: string) {
  return value.replace(/[<>&'"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

function lastmodTag(date?: string) {
  return date ? `<lastmod>${date}</lastmod>` : "";
}

function xmlResponse(body: string) {
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}

export function urlSet(entries: SitemapEntry[]) {
  const urls = entries.map((e) => {
    const images = (e.images ?? [])
      .map((src) => `<image:image><image:loc>${escapeXml(src)}</image:loc></image:image>`)
      .join("");
    return `<url><loc>${escapeXml(e.url)}</loc>${lastmodTag(e.lastModified)}${images}</url>`;
  });
  return xmlResponse(
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join("\n")}\n</urlset>`,
  );
}

export function sitemapIndex(sitemaps: { path: string; lastModified?: string }[]) {
  const items = sitemaps.map(
    (s) => `<sitemap><loc>${escapeXml(`${SITE_URL}${s.path}`)}</loc>${lastmodTag(s.lastModified)}</sitemap>`,
  );
  return xmlResponse(
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join("\n")}\n</sitemapindex>`,
  );
}
