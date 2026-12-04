import type { MetadataRoute } from "next";
import { countPublishedPosts, getPublishedSlugs } from "@/lib/posts";
import staticRoutes from "@/lib/static-routes.json";
import routeLastModified from "@/lib/route-lastmod.json";
import highSecurityGallery from "@/lib/high-security-gallery.json";
import { POSTS_PER_PAGE } from "./blog/BlogIndex";

const BASE_URL = "https://secure-house.co.uk";

// Real pages that shouldn't be indexed: /thank-you/ is only reached after
// submitting a form, so it's no use to searchers.
const EXCLUDED_ROUTES = new Set(["/thank-you"]);

// Rebuilt instantly whenever a post is saved or deleted in /admin
// (revalidatePath in app/admin/_actions/posts.ts), hourly otherwise.
// The page list comes from lib/static-routes.json, written by
// lib/generate-static-routes.mjs before every dev/build - app/ itself
// can't be read here because it doesn't exist inside Netlify's functions.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = staticRoutes.filter((route) => !EXCLUDED_ROUTES.has(route));

  const dates: Record<string, string> = routeLastModified;
  const staticEntries: MetadataRoute.Sitemap = pages.map((route) => ({
    url: `${BASE_URL}${route}${route.endsWith("/") ? "" : "/"}`,
    lastModified: dates[route],
    // Only the first batch of this gallery is in the page HTML, so every photo
    // is listed here for image search.
    images:
      route === "/doors/high-security-doors"
        ? highSecurityGallery.map((photo) => `${BASE_URL}${photo.href}`)
        : undefined,
  }));

  // getPages() above walks page.tsx files on disk and explicitly skips every
  // [slug] directory (dynamic routes aren't real filesystem URLs) - the only
  // public dynamic route is /blog/[slug], so its real posts are added here
  // instead, straight from Supabase (posts marked noindex in the admin are
  // left out).
  const blogPosts = await getPublishedSlugs("blog");

  const postEntries = blogPosts
    .filter((post) => !post.noindex)
    .map((post) => ({
      url: `${BASE_URL}/blog/${post.slug}/`,
      lastModified: new Date(post.updated_at),
    }));

  // /blog/page/[page] is skipped by getPages() for the same reason, so list
  // its pages here too (page 1 is /blog/ itself, already in staticEntries).
  const totalPages = Math.ceil((await countPublishedPosts()) / POSTS_PER_PAGE);
  // A listing page changes when the newest post does.
  const newestPost = blogPosts.map((post) => post.updated_at).sort().at(-1);
  const blogPageEntries = Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => ({
    url: `${BASE_URL}/blog/page/${i + 2}/`,
    lastModified: newestPost ? new Date(newestPost) : undefined,
  }));

  return [...staticEntries, ...blogPageEntries, ...postEntries];
}
