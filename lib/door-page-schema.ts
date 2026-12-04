// JSON-LD for the High Security, Communal Entrance, Bespoke and Arched door pages: one
// @graph per page with stable @ids. Every fact here also appears on the site.
// Not included until the owner confirms them: map coordinates, datePublished,
// an author, prices and reviews.

import { SEO_PAGES_UPDATED } from "./seo";
import { faqSchemaNode, type Faq } from "./seo-faqs";

const SITE = "https://secure-house.co.uk";
const ORG_ID = `${SITE}/#organization`;
const BUSINESS_ID = `${SITE}/#localbusiness`;
const LOGO = `${SITE}/icon.png`;
const UK = { "@type": "Country", name: "United Kingdom" };
const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Unit 20, Progress Park, Ribocon Way",
  addressLocality: "Luton",
  postalCode: "LU4 9UR",
  addressCountry: "GB",
};

const organization = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "Secure House Ltd",
  url: `${SITE}/`,
  logo: { "@type": "ImageObject", url: LOGO },
  sameAs: [
    "https://www.facebook.com/securehouseuk",
    "https://www.instagram.com/securehouseuk/",
    "https://www.youtube.com/@securehouse8711",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: "+44 20 7859 4207",
    email: "info@secure-house.co.uk",
    areaServed: "GB",
    availableLanguage: "en-GB",
  },
};

const localBusiness = {
  "@type": "HomeAndConstructionBusiness",
  "@id": BUSINESS_ID,
  name: "Secure House Ltd",
  url: `${SITE}/`,
  image: LOGO,
  telephone: "+44 20 7859 4207",
  email: "info@secure-house.co.uk",
  address: ADDRESS,
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "18:00",
  },
  parentOrganization: { "@id": ORG_ID },
};

export function doorPageSchema(page: {
  slug: string;
  crumb: string;
  title: string;
  description: string;
  image: string;
  service: { name: string; description: string; types: string[]; category: string };
  faqs: Faq[];
  /** Date the copy was last revised, if it differs from SEO_PAGES_UPDATED. */
  updated?: string;
}) {
  const url = `${SITE}/doors/${page.slug}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      localBusiness,
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: page.title,
        description: page.description,
        inLanguage: "en-GB",
        dateModified: page.updated ?? SEO_PAGES_UPDATED,
        primaryImageOfPage: { "@type": "ImageObject", url: `${SITE}${page.image}` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        about: { "@id": `${url}#service` },
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Doors", item: `${SITE}/doors/` },
          { "@type": "ListItem", position: 3, name: page.crumb, item: url },
        ],
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.service.name,
        url,
        description: page.service.description,
        serviceType: page.service.types,
        category: page.service.category,
        provider: { "@id": ORG_ID },
        areaServed: UK,
      },
      faqSchemaNode(url, page.faqs),
    ],
  };
}
