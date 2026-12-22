import Link from "next/link";
import type { Metadata } from "next";
import staticRoutes from "@/lib/static-routes.json";
import { getPublishedPostTitles } from "@/lib/posts";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import styles from "./page.module.css";

const TITLE = "Sitemap | Secure House";
const DESCRIPTION = "Every page and blog article on the Secure House website in one place.";
const URL = "https://secure-house.co.uk/site-map/";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

// Refreshed instantly when a post is saved in /admin (revalidatePath).
export const revalidate = 3600;

// Names that can't be worked out from the address. Anything not listed is
// named after its slug, so a new page appears here without editing this file.
const LABELS: Record<string, string> = {
  "/doors": "All doors",
  "/door-styles": "All door styles",
  "/windows": "All windows",
  "/garage-doors": "All garage doors",
  "/grilles-shutters": "All grilles and shutters",
  "/doors/bullet-proof-doors": "Bullet Proof Doors",
  "/doors/profile-doors/fuego-fire": "Fuego Fire Profile Doors",
  "/doors/profile-doors/presto-bullet-proof": "Presto Bullet Proof Profile Doors",
  "/doors/profile-doors/stainless-steel": "Stainless Steel Profile Doors",
  "/doors/profile-doors/unico-slim-line": "Unico Slim Line Profile Doors",
  "/garage-doors/tracless-garage-doors": "Trackless Garage Doors",
  "/garage-doors/side-hinged-garage-doors": "Side Hinged Garage Doors",
  "/grilles-shutters/colllabsible-grilles": "Collapsible Grilles",
};

// Not listed: the homepage and blog have their own places below, the form's
// thank-you page is only reached after an enquiry, and this is this page.
const HIDDEN = new Set(["/", "/blog", "/thank-you", "/site-map"]);

function label(route: string) {
  return (
    LABELS[route] ??
    route
      .split("/")
      .at(-1)!
      .split("-")
      .map((word) => word[0].toUpperCase() + word.slice(1))
      .join(" ")
  );
}

type LinkItem = { href: string; label: string };
type Group = { title?: string; links: LinkItem[] };

function toLink(route: string): LinkItem {
  return { href: `${route}/`, label: label(route) };
}

const routes = staticRoutes.filter((route) => !HIDDEN.has(route));
const under = (prefix: string) => routes.filter((r) => r === prefix || r.startsWith(`${prefix}/`)).map(toLink);

const PRODUCT_PREFIXES = ["/doors", "/windows", "/garage-doors", "/grilles-shutters"];
const SECTION_PREFIXES = [...PRODUCT_PREFIXES, "/door-styles"];
const otherRoutes = routes.filter((r) => !SECTION_PREFIXES.some((p) => r === p || r.startsWith(`${p}/`)));

export default async function SiteMapPage() {
  const posts = await getPublishedPostTitles("blog");

  const sections: { title: string; groups: Group[] }[] = [
    {
      title: "Products",
      groups: [
        { title: "Doors", links: under("/doors") },
        { title: "Windows", links: under("/windows") },
        { title: "Garage doors", links: under("/garage-doors") },
        { title: "Grilles and shutters", links: under("/grilles-shutters") },
      ],
    },
    { title: "Door styles", groups: [{ links: under("/door-styles") }] },
    {
      title: "Insights",
      groups: [
        { links: [{ href: "/blog/", label: "Blog" }] },
        {
          title: "Blog articles",
          links: posts.map((post) => ({ href: `/blog/${post.slug}/`, label: post.title })),
        },
      ],
    },
    {
      title: "About us",
      groups: [
        {
          links: [
            ...otherRoutes.map(toLink),
            { href: "https://gallery.secure-house.co.uk/", label: "Gallery" },
            { href: "/legacy-assets/uploads/2025/03/Secure-House-terms-and-conditions-2024.pdf", label: "Terms and Conditions" },
          ],
        },
      ],
    },
  ];

  return (
    <>
      {/* Base theme CSS the shared Header and Footer need (see BlogIndex). */}
      <link rel="stylesheet" href="/legacy-assets/uploads/fusion-styles/3978f22170001630860f0711fbc80184.min.css" />
      <div className={styles.wrapper}>
        <p className={styles.eyebrow}>Support</p>
        <h1 className={styles.heading}>Sitemap</h1>
        <Link href="/" className={styles.home}>
          Homepage
        </Link>

        {sections.map((section) => (
          <section key={section.title} className={styles.section}>
            <h2 className={styles.sectionTitle}>{section.title}</h2>
            <div>
              {section.groups.map((group, i) => (
                <div key={group.title ?? i} className={styles.group}>
                  {group.title && <h3 className={styles.groupTitle}>{group.title}</h3>}
                  <ul className={styles.links}>
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <a href={link.href} className={styles.link}>
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
