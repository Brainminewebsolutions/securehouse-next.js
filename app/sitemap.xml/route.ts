import { getBlogEntries, getPageEntries, newest, sitemapIndex } from "@/lib/sitemaps";

export const revalidate = 3600;

export async function GET() {
  const [pages, blogs] = await Promise.all([getPageEntries(), getBlogEntries()]);
  return sitemapIndex([
    { path: "/pages-sitemap.xml", lastModified: newest(pages.map((e) => e.lastModified)) },
    { path: "/blogs-sitemap.xml", lastModified: newest(blogs.map((e) => e.lastModified)) },
  ]);
}
