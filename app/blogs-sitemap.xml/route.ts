import { getBlogEntries, urlSet } from "@/lib/sitemaps";

export const revalidate = 3600;

export async function GET() {
  return urlSet(await getBlogEntries());
}
