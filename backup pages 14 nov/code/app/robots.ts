import type { MetadataRoute } from "next";

// Per the robots.txt audit: allow all crawlers, explicitly allow the AI
// search/training bots, and declare only /sitemap.xml. /admin/ and /api/ are
// the only restricted paths. Each bot gets its own group, and a bot with its
// own group ignores the "*" group, so the restriction is repeated per group.
const AI_BOTS = [
  "OAI-SearchBot",
  "PerplexityBot",
  "ClaudeBot",
  "Claude-User",
  "GPTBot",
  "Google-Extended",
];

const PRIVATE_PATHS = ["/admin/", "/api/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE_PATHS },
      ...AI_BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow: PRIVATE_PATHS })),
    ],
    sitemap: "https://secure-house.co.uk/sitemap.xml",
  };
}
