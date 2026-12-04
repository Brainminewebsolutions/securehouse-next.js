// Auto-generated schema definitions from "Secure House - FAQ, Service, Product Schema All Pages.docx"
// Validated for Schema.org and Google Rich Results compliance.

import { FIRE_DOOR_FAQS } from "./fire-resistant-doors-faq";
import { doorPageSchema } from "./door-page-schema";
import { faqSchemaNode, GARAGE_DOORS_FAQS, SECTIONAL_FAQS, SIDE_HINGED_FAQS, ARCHED_DOORS_FAQS, BESPOKE_DOORS_FAQS, HIGH_SECURITY_FAQS, COMMUNAL_FAQS, GEORGIAN_FAQS, FRENCH_FAQS, SECURITY_SHUTTERS_FAQS, VICTORIAN_FAQS } from "./seo-faqs";

export const PAGE_SCHEMAS: Record<string, Record<string, any>> = {
  "/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://secure-house.co.uk/#website",
        "url": "https://secure-house.co.uk/",
        "name": "Secure House",
        "description": "Bespoke high-security doors, windows, grilles and garage doors engineered and installed across the UK.",
        "publisher": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization"
        }
      },
      {
        "@type": "Organization",
        "@id": "https://secure-house.co.uk/#organization",
        "name": "Secure House Ltd",
        "url": "https://secure-house.co.uk/",
        "logo": "https://secure-house.co.uk/legacy-assets/uploads/al_opt_content/IMAGE/secure-house.co.uk/wp-content/uploads/2024/10/Group-175-scaled.webp",
        "telephone": "+44 20 7859 4207",
        "email": "info@secure-house.co.uk",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Unit 20, Progress Park, Ribocon Way",
          "addressLocality": "Luton",
          "postalCode": "LU4 9UR",
          "addressCountry": "GB"
        }
      }
    ]
  },
  "/doors/panic-room-doors/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/doors/panic-room-doors/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Doors",
            "item": "https://secure-house.co.uk/doors/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Panic Room Doors",
            "item": "https://secure-house.co.uk/doors/panic-room-doors/"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://secure-house.co.uk/doors/panic-room-doors/#service",
        "name": "Panic Room Door Design and Installation",
        "url": "https://secure-house.co.uk/doors/panic-room-doors/",
        "description": "Secure House provides bespoke panic room and safe room door solutions for residential and commercial properties, including concealed doors, sliding security doors, reinforced security doors and customised vault door solutions.",
        "serviceType": [
          "Panic Room Door Design",
          "Panic Room Door Manufacturing",
          "Panic Room Door Installation",
          "Safe Room Door Solutions",
          "Vault Door Installation"
        ],
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "category": "Security Door Services"
      }
    ]
  },
  "/doors/bullet-proof-doors/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/doors/bullet-proof-doors/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Doors",
            "item": "https://secure-house.co.uk/doors/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Bullet Proof Doors",
            "item": "https://secure-house.co.uk/doors/bullet-proof-doors/"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://secure-house.co.uk/doors/bullet-proof-doors/#service",
        "name": "Bulletproof Door Design and Installation",
        "url": "https://secure-house.co.uk/doors/bullet-proof-doors/",
        "description": "Secure House provides bespoke bulletproof and ballistic door solutions for residential and commercial properties, including safe rooms, banks, government buildings and jewellery stores.",
        "serviceType": [
          "Bulletproof Door Design",
          "Ballistic Door Manufacturing",
          "Bulletproof Door Installation",
          "Safe Room Door Solutions"
        ],
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "category": "Security Door Services"
      }
    ]
  },
  "/doors/fire-resistant-doors/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/doors/fire-resistant-doors/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Doors",
            "item": "https://secure-house.co.uk/doors/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Fire Resistant Doors",
            "item": "https://secure-house.co.uk/doors/fire-resistant-doors/"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://secure-house.co.uk/doors/fire-resistant-doors/#service",
        "name": "Fire Resistant Door Supply and Installation",
        "url": "https://secure-house.co.uk/doors/fire-resistant-doors/",
        "description": "Secure House supplies and installs fire resistant doors for residential and commercial properties, including stairwells, corridors, apartments and workplaces.",
        "serviceType": [
          "Fire Resistant Door Supply",
          "Fire Resistant Door Installation",
          "Fire-Rated Glazing Solutions",
          "Commercial Fire Door Solutions",
          "Residential Fire Door Solutions"
        ],
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "category": "Security Door Services"
      },
      {
        "@type": "FAQPage",
        "@id": "https://secure-house.co.uk/doors/fire-resistant-doors/#faq",
        "url": "https://secure-house.co.uk/doors/fire-resistant-doors/",
        "mainEntity": FIRE_DOOR_FAQS.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      }
    ]
  },
  "/doors/communal-entrance-doors/": doorPageSchema({
    slug: "communal-entrance-doors",
    crumb: "Communal Entrance Doors",
    title: "Communal Entrance Doors for Flats, Fire-Rated | Secure House",
    description: "Communal entrance doors for flats and apartment blocks. Secure, fire-rated options with access control, made to order in the UK. Request your free quote.",
    image: "/legacy-assets/optimised/hero-communal-1533.webp",
    service: {
      name: "Communal Entrance Door Supply and Installation",
      description: "Secure House supplies and installs communal entrance doors for apartment blocks, offices and other shared buildings, with secure locking and access control options.",
      types: [
        "Communal Entrance Door Supply",
        "Communal Entrance Door Installation",
        "Access Control Door Solutions",
        "Secure Locking Systems"
      ],
      category: "Security Door Services"
    },
    faqs: COMMUNAL_FAQS
  }),
  "/garage-doors/side-hinged-garage-doors/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/garage-doors/side-hinged-garage-doors/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Garage Doors",
            "item": "https://secure-house.co.uk/garage-doors/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Side Hinged Garage Doors",
            "item": "https://secure-house.co.uk/garage-doors/side-hinged-garage-doors/"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://secure-house.co.uk/garage-doors/side-hinged-garage-doors/#service",
        "name": "Side Hinged Garage Door Design and Installation",
        "url": "https://secure-house.co.uk/garage-doors/side-hinged-garage-doors/",
        "description": "Secure House designs, manufactures and installs side hinged garage doors for residential and commercial properties, in steel, aluminium or timber, with automation options.",
        "serviceType": [
          "Side Hinged Garage Door Design",
          "Side Hinged Garage Door Manufacturing",
          "Side Hinged Garage Door Installation",
          "Garage Door Automation"
        ],
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "category": "Garage Door Services"
      },
      faqSchemaNode("https://secure-house.co.uk/garage-doors/side-hinged-garage-doors/", SIDE_HINGED_FAQS)
    ]
  },
  "/garage-doors/sectional-garage-doors/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/garage-doors/sectional-garage-doors/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Garage Doors",
            "item": "https://secure-house.co.uk/garage-doors/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Sectional Garage Doors",
            "item": "https://secure-house.co.uk/garage-doors/sectional-garage-doors/"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://secure-house.co.uk/garage-doors/sectional-garage-doors/#service",
        "name": "Sectional Garage Door Design and Installation",
        "url": "https://secure-house.co.uk/garage-doors/sectional-garage-doors/",
        "description": "Secure House designs, supplies and installs sectional and side sliding sectional garage doors, with insulation, bespoke design options and automation for residential properties.",
        "serviceType": [
          "Sectional Garage Door Design",
          "Sectional Garage Door Installation",
          "Side Sliding Sectional Garage Door Installation",
          "Insulated Garage Door Solutions",
          "Garage Door Automation"
        ],
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "category": "Garage Door Services"
      },
      faqSchemaNode("https://secure-house.co.uk/garage-doors/sectional-garage-doors/", SECTIONAL_FAQS)
    ]
  },
  "/doors/bespoke-doors/": doorPageSchema({
    slug: "bespoke-doors",
    crumb: "Bespoke Doors",
    title: "Bespoke Doors and Front Door Manufacturers | Secure House",
    description: "Bespoke front doors made to your size, style and security level by specialist UK door manufacturers. See our process and projects. Free consultation today.",
    image: "/legacy-assets/optimised/hero-bespoke-2560.webp",
    service: {
      name: "Bespoke Door Design and Installation",
      description: "Secure House designs, engineers and installs bespoke front doors for residential and commercial properties, in steel, aluminium, wood and glass, tailored to each client's needs.",
      types: [
        "Bespoke Door Design",
        "Bespoke Door Engineering",
        "Bespoke Door Manufacturing",
        "Bespoke Door Installation"
      ],
      category: "Bespoke Door Services"
    },
    faqs: BESPOKE_DOORS_FAQS,
    updated: "2026-12-04"
  }),
  "/doors/high-security-doors/": doorPageSchema({
    slug: "high-security-doors",
    crumb: "High Security Doors",
    title: "High Security Doors UK | Security Front Doors | Secure House",
    description: "High security front doors made in the UK. Steel security doors with multi-point locking, fire and acoustic options for homes and business. Free consultation.",
    image: "/legacy-assets/optimised/hero-high-security-2303.webp",
    service: {
      name: "High Security Door Design and Installation",
      description: "Secure House designs, manufactures and installs high security steel doors for homes and businesses, with bespoke finishes, insulation and professional installation.",
      types: [
        "High Security Door Design",
        "High Security Door Manufacturing",
        "High Security Door Installation",
        "Steel Security Door Solutions",
        "Commercial Security Door Solutions"
      ],
      category: "Security Door Services"
    },
    faqs: HIGH_SECURITY_FAQS,
    updated: "2026-12-04"
  }),
  "/doors/arched-doors/": doorPageSchema({
    slug: "arched-doors",
    crumb: "Arched Doors",
    title: "Arched Doors | Bespoke Arched Front Doors UK | Secure House",
    description: "Made to measure arched doors and arched front doors, built in the UK with steel-reinforced security. For period and modern homes. Free consultation today.",
    image: "/legacy-assets/uploads/2025/04/Arched-white-door.webp",
    updated: "2026-11-28",
    service: {
      name: "Arched Door Design, Manufacture and Installation",
      description: "Secure House designs, manufactures and installs made to measure arched front doors with steel-reinforced construction for period, contemporary and commercial properties.",
      types: [
        "Arched Door Design",
        "Arched Door Manufacturing",
        "Arched Door Installation"
      ],
      category: "Arched Door Services"
    },
    faqs: ARCHED_DOORS_FAQS
  }),
  "/doors/curved-glass-doors/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/doors/curved-glass-doors/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Doors",
            "item": "https://secure-house.co.uk/doors/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Curved Glass Doors",
            "item": "https://secure-house.co.uk/doors/curved-glass-doors/"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://secure-house.co.uk/doors/curved-glass-doors/#service",
        "name": "Curved Glass Door Design and Installation",
        "url": "https://secure-house.co.uk/doors/curved-glass-doors/",
        "description": "Secure House designs, manufactures and installs made-to-measure curved glass doors for residential and commercial properties, including a full site survey and a free, no-obligation quote.",
        "serviceType": [
          "Curved Glass Door Design",
          "Curved Glass Door Manufacturing",
          "Curved Glass Door Installation",
          "Site Survey and Measurement"
        ],
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "category": "Security Door Services"
      }
    ]
  },
  "/doors/stained-glass-doors/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/doors/stained-glass-doors/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Doors",
            "item": "https://secure-house.co.uk/doors/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Stained Glass Doors",
            "item": "https://secure-house.co.uk/doors/stained-glass-doors/"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://secure-house.co.uk/doors/stained-glass-doors/#service",
        "name": "Stained Glass Door Design and Installation",
        "url": "https://secure-house.co.uk/doors/stained-glass-doors/",
        "description": "Secure House designs, manufactures and installs secure stained glass doors, including panel restoration and replacement and panels matched to existing windows, fanlights and sidelights.",
        "serviceType": [
          "Stained Glass Door Design",
          "Stained Glass Door Manufacturing",
          "Stained Glass Door Installation",
          "Stained Glass Panel Restoration and Replacement"
        ],
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "category": "Security Door Services"
      }
    ]
  },
  "/grilles-shutters/security-shutters/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/grilles-shutters/security-shutters/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Grilles & Shutters",
            "item": "https://secure-house.co.uk/grilles-shutters/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Security Shutters",
            "item": "https://secure-house.co.uk/grilles-shutters/security-shutters/"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://secure-house.co.uk/grilles-shutters/security-shutters/#service",
        "name": "Security Shutter Design and Installation",
        "url": "https://secure-house.co.uk/grilles-shutters/security-shutters/",
        "description": "Secure House supplies and installs domestic and high security shutters across the UK, custom-made to fit windows and doors, with automation and bespoke finish options.",
        "serviceType": [
          "Domestic Security Shutters",
          "High Security Shutters",
          "Security Shutter Manufacturing",
          "Security Shutter Installation",
          "Automated Security Shutters"
        ],
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "category": "Security Shutter Services"
      },
      {
        "@type": "ItemList",
        "@id": "https://secure-house.co.uk/grilles-shutters/security-shutters/#shutter-types",
        "name": "Shutter types",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Roller security shutters" },
          { "@type": "ListItem", "position": 2, "name": "Manual shutters" },
          { "@type": "ListItem", "position": 3, "name": "Electric operated shutters" },
          { "@type": "ListItem", "position": 4, "name": "High security shutters" }
        ]
      },
      faqSchemaNode("https://secure-house.co.uk/grilles-shutters/security-shutters/", SECURITY_SHUTTERS_FAQS)
    ]
  },
  "/door-styles/georgian-doors/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/door-styles/georgian-doors/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Door Styles",
            "item": "https://secure-house.co.uk/door-styles/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Georgian Doors",
            "item": "https://secure-house.co.uk/door-styles/georgian-doors/"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://secure-house.co.uk/door-styles/georgian-doors/#service",
        "name": "Georgian Door Design and Installation",
        "url": "https://secure-house.co.uk/door-styles/georgian-doors/",
        "description": "Secure House designs, manufactures and installs Georgian front doors, including grand Georgian designs, with customisable colours, panel layouts, glazing and hardware.",
        "serviceType": [
          "Georgian Door Design",
          "Georgian Door Manufacturing",
          "Georgian Door Installation",
          "Bespoke Georgian Front Doors"
        ],
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "category": "Bespoke Door Services"
      },
      faqSchemaNode("https://secure-house.co.uk/door-styles/georgian-doors/", GEORGIAN_FAQS)
    ]
  },
  "/doors/profile-doors/unico-slim-line/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/doors/profile-doors/unico-slim-line/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Doors",
            "item": "https://secure-house.co.uk/doors/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Profile Doors",
            "item": "https://secure-house.co.uk/doors/profile-doors/"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Unico Slim-Line",
            "item": "https://secure-house.co.uk/doors/profile-doors/unico-slim-line/"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://secure-house.co.uk/doors/profile-doors/unico-slim-line/#service",
        "name": "Unico Slim-Line Security Door Design and Installation",
        "url": "https://secure-house.co.uk/doors/profile-doors/unico-slim-line/",
        "description": "Secure House provides bespoke Unico Slim-Line security door solutions for residential and commercial properties, featuring ultra-narrow sightlines, advanced thermal break insulation, RC-rated burglar resistance, and acoustic insulation up to 46 dB.",
        "serviceType": [
          "Slim-Line Security Door Design",
          "Slim-Line Security Door Manufacturing",
          "Slim-Line Security Door Installation",
          "Bespoke Steel Profile Door Solutions"
        ],
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "category": "Security Door Services"
      }
    ]
  },
  "/doors/profile-doors/presto-bullet-proof/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/doors/profile-doors/presto-bullet-proof/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Doors",
            "item": "https://secure-house.co.uk/doors/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Profile Doors",
            "item": "https://secure-house.co.uk/doors/profile-doors/"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Presto Bullet-Proof",
            "item": "https://secure-house.co.uk/doors/profile-doors/presto-bullet-proof/"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://secure-house.co.uk/doors/profile-doors/presto-bullet-proof/#service",
        "name": "Presto Bullet-Proof Door Design and Installation",
        "url": "https://secure-house.co.uk/doors/profile-doors/presto-bullet-proof/",
        "description": "Secure House designs and installs bespoke Presto Bullet-Proof security doors with ballistic-rated protection for high-risk residential and commercial properties, featuring heavy-duty security hardware, multi-point locking, and ballistic glazing.",
        "serviceType": [
          "Bullet-Proof Door Design",
          "Bullet-Proof Door Manufacturing",
          "Bullet-Proof Door Installation",
          "Ballistic-Rated Security Solutions"
        ],
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "category": "Security Door Services"
      }
    ]
  },
  "/doors/profile-doors/fuego-fire/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/doors/profile-doors/fuego-fire/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Doors",
            "item": "https://secure-house.co.uk/doors/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Profile Doors",
            "item": "https://secure-house.co.uk/doors/profile-doors/"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Fuego Fire",
            "item": "https://secure-house.co.uk/doors/profile-doors/fuego-fire/"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://secure-house.co.uk/doors/profile-doors/fuego-fire/#service",
        "name": "Fuego Fire-Rated Security Door Design and Installation",
        "url": "https://secure-house.co.uk/doors/profile-doors/fuego-fire/",
        "description": "Secure House designs and installs bespoke Fuego fire-rated security doors for residential and commercial properties, combining certified fire resistance (EI30\u2013EI120) with burglar resistance, bullet resistance, smoke control, and acoustic insulation.",
        "serviceType": [
          "Fire-Rated Security Door Design",
          "Fire-Rated Security Door Manufacturing",
          "Fire-Rated Security Door Installation",
          "Fire Door Compliance Solutions"
        ],
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "category": "Security Door Services"
      }
    ]
  },
  "/door-styles/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/door-styles/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Door Styles",
            "item": "https://secure-house.co.uk/door-styles/"
          }
        ]
      },
      {
        "@type": "CollectionPage",
        "@id": "https://secure-house.co.uk/door-styles/#webpage",
        "name": "Security Door Styles",
        "url": "https://secure-house.co.uk/door-styles/",
        "description": "Browse Secure House's full range of bespoke high-security door styles, including Victorian, Edwardian, Georgian, French, arched, industrial Crittall-style, curved glass, and stained glass designs. All engineered with concealed steel-reinforced security.",
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://secure-house.co.uk/#website",
          "name": "Secure House",
          "url": "https://secure-house.co.uk/"
        },
        "about": {
          "@type": "Service",
          "@id": "https://secure-house.co.uk/door-styles/#service",
          "name": "Bespoke Security Door Styles",
          "description": "Secure House offers a wide range of bespoke security door styles designed to match any architectural aesthetic, from period properties to contemporary homes, all engineered with concealed steel-reinforced security.",
          "serviceType": [
            "Victorian Security Doors",
            "Edwardian Security Doors",
            "Georgian Security Doors",
            "French Security Doors",
            "Arched Security Doors",
            "Industrial Style Security Doors",
            "Bespoke Door Design"
          ],
          "provider": {
            "@type": "Organization",
            "@id": "https://secure-house.co.uk/#organization",
            "name": "Secure House Ltd",
            "url": "https://secure-house.co.uk/",
            "telephone": "+44 20 7859 4207",
            "email": "info@secure-house.co.uk",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Unit 20, Progress Park, Ribocon Way",
              "addressLocality": "Luton",
              "postalCode": "LU4 9UR",
              "addressCountry": "GB"
            }
          },
          "areaServed": {
            "@type": "Country",
            "name": "United Kingdom"
          },
          "category": "Security Door Services"
        }
      }
    ]
  },
  "/door-styles/edwardian-doors/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/door-styles/edwardian-doors/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Door Styles",
            "item": "https://secure-house.co.uk/door-styles/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Edwardian Doors",
            "item": "https://secure-house.co.uk/door-styles/edwardian-doors/"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://secure-house.co.uk/door-styles/edwardian-doors/#service",
        "name": "Edwardian Security Door Design and Installation",
        "url": "https://secure-house.co.uk/door-styles/edwardian-doors/",
        "description": "Secure House designs and installs bespoke Edwardian-style security doors that blend period aesthetics with modern security engineering, featuring brass and black ironmongery, heritage colours, decorative mouldings, steel-reinforced cores, and reinforced laminated security glazing.",
        "serviceType": [
          "Edwardian Door Design",
          "Edwardian Door Manufacturing",
          "Edwardian Door Installation",
          "Period Property Security Solutions"
        ],
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "category": "Security Door Services"
      }
    ]
  },
  "/door-styles/french-doors/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/door-styles/french-doors/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Door Styles",
            "item": "https://secure-house.co.uk/door-styles/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "French Doors",
            "item": "https://secure-house.co.uk/door-styles/french-doors/"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://secure-house.co.uk/door-styles/french-doors/#service",
        "name": "French Security Door Design and Installation",
        "url": "https://secure-house.co.uk/door-styles/french-doors/",
        "description": "Secure House designs and installs bespoke high-security French doors for residential properties, featuring advanced multi-point locking, reinforced meeting stiles, specialist security glazing, fingerprint recognition, and smart-home integration. Available in Victorian, Edwardian, or contemporary styles.",
        "serviceType": [
          "French Door Design",
          "French Door Manufacturing",
          "French Door Installation",
          "Patio Security Door Solutions"
        ],
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "category": "Security Door Services"
      },
      faqSchemaNode("https://secure-house.co.uk/door-styles/french-doors/", FRENCH_FAQS)
    ]
  },
  "/windows/high-security-steel-windows/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/windows/high-security-steel-windows/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Windows",
            "item": "https://secure-house.co.uk/windows/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "High Security Steel Windows",
            "item": "https://secure-house.co.uk/windows/high-security-steel-windows/"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://secure-house.co.uk/windows/high-security-steel-windows/#service",
        "name": "High Security Steel Window Design and Installation",
        "url": "https://secure-house.co.uk/windows/high-security-steel-windows/",
        "description": "Secure House provides bespoke high-security steel window solutions for residential and commercial properties, featuring rigid steel frames, P6B and ballistic-rated security glazing, integrated multi-point locking, and custom manufacturing to specific project dimensions.",
        "serviceType": [
          "Steel Window Design",
          "Steel Window Manufacturing",
          "Steel Window Installation",
          "High Security Window Solutions"
        ],
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "category": "Security Window Services"
      }
    ]
  },
  "/windows/security-aluminium-windows/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/windows/security-aluminium-windows/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Windows",
            "item": "https://secure-house.co.uk/windows/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Security Aluminium Windows",
            "item": "https://secure-house.co.uk/windows/security-aluminium-windows/"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://secure-house.co.uk/windows/security-aluminium-windows/#service",
        "name": "Security Aluminium Window Design and Installation",
        "url": "https://secure-house.co.uk/windows/security-aluminium-windows/",
        "description": "Secure House designs and installs bespoke security aluminium windows for residential and commercial properties, utilising premium profiles engineered to European security standards with concealed security mechanisms, custom shapes, and RAL powder-coated finishes.",
        "serviceType": [
          "Aluminium Window Design",
          "Aluminium Window Manufacturing",
          "Aluminium Window Installation",
          "Security Window Solutions"
        ],
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "category": "Security Window Services"
      }
    ]
  },
  "/grilles-shutters/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/grilles-shutters/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Grilles & Shutters",
            "item": "https://secure-house.co.uk/grilles-shutters/"
          }
        ]
      },
      {
        "@type": "CollectionPage",
        "@id": "https://secure-house.co.uk/grilles-shutters/#webpage",
        "name": "Security Grilles & Shutters",
        "url": "https://secure-house.co.uk/grilles-shutters/",
        "description": "Explore Secure House's range of security grilles and shutters for residential and commercial properties, including motorised roller shutters rated up to RC3/SR1\u2013SR4, high-security compact shutters, and collapsible retractable steel grilles.",
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://secure-house.co.uk/#website",
          "name": "Secure House",
          "url": "https://secure-house.co.uk/"
        },
        "about": {
          "@type": "Service",
          "@id": "https://secure-house.co.uk/grilles-shutters/#service",
          "name": "Security Grilles & Shutters Design and Installation",
          "description": "Secure House provides a comprehensive range of security grilles and shutters for residential and commercial properties, including motorised smart-controlled roller shutters, high-security compact shutters, and collapsible retractable steel grilles with thermal insulation and sound dampening.",
          "serviceType": [
            "Collapsible Grille Installation",
            "Roller Shutter Installation",
            "High-Security Shutter Installation",
            "Security Grille Design",
            "Motorised Shutter Solutions"
          ],
          "provider": {
            "@type": "Organization",
            "@id": "https://secure-house.co.uk/#organization",
            "name": "Secure House Ltd",
            "url": "https://secure-house.co.uk/",
            "telephone": "+44 20 7859 4207",
            "email": "info@secure-house.co.uk",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Unit 20, Progress Park, Ribocon Way",
              "addressLocality": "Luton",
              "postalCode": "LU4 9UR",
              "addressCountry": "GB"
            }
          },
          "areaServed": {
            "@type": "Country",
            "name": "United Kingdom"
          },
          "category": "Security Grille & Shutter Services"
        }
      }
    ]
  },
  "/grilles-shutters/colllabsible-grilles/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/grilles-shutters/colllabsible-grilles/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Grilles & Shutters",
            "item": "https://secure-house.co.uk/grilles-shutters/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Collapsible Grilles",
            "item": "https://secure-house.co.uk/grilles-shutters/colllabsible-grilles/"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://secure-house.co.uk/grilles-shutters/colllabsible-grilles/#service",
        "name": "Collapsible Security Grille Design and Installation",
        "url": "https://secure-house.co.uk/grilles-shutters/colllabsible-grilles/",
        "description": "Secure House designs and installs bespoke collapsible security grilles for windows and doors, providing retractable concertina protection with security ratings up to SR4/LPS 1175, multi-point locking, and flexible tracking options including hinged, lift-up, and removable configurations.",
        "serviceType": [
          "Collapsible Grille Design",
          "Collapsible Grille Manufacturing",
          "Collapsible Grille Installation",
          "Retractable Security Solutions"
        ],
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "category": "Security Grille Services"
      }
    ]
  },
  "/garage-doors/tracless-garage-doors/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/garage-doors/tracless-garage-doors/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Garage Doors",
            "item": "https://secure-house.co.uk/garage-doors/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Trackless Garage Doors",
            "item": "https://secure-house.co.uk/garage-doors/tracless-garage-doors/"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://secure-house.co.uk/garage-doors/tracless-garage-doors/#service",
        "name": "Trackless Garage Door Design and Installation",
        "url": "https://secure-house.co.uk/garage-doors/tracless-garage-doors/",
        "description": "Secure House designs and installs bespoke trackless garage doors featuring innovative no-track mechanisms, counterweight systems, minimal headroom requirements, integrated locking, and custom finishes to match any property architecture.",
        "serviceType": [
          "Trackless Garage Door Design",
          "Trackless Garage Door Manufacturing",
          "Trackless Garage Door Installation",
          "Automated Garage Door Solutions"
        ],
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "category": "Garage Door Services"
      }
    ]
  },
  "/garage-doors/sliding-garage-doors/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/garage-doors/sliding-garage-doors/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Garage Doors",
            "item": "https://secure-house.co.uk/garage-doors/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Sliding Garage Doors",
            "item": "https://secure-house.co.uk/garage-doors/sliding-garage-doors/"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://secure-house.co.uk/garage-doors/sliding-garage-doors/#service",
        "name": "Sliding Garage Door Design and Installation",
        "url": "https://secure-house.co.uk/garage-doors/sliding-garage-doors/",
        "description": "Secure House designs and installs bespoke sliding garage doors for residential and commercial properties, featuring side-sliding sectional mechanisms, insulated panels, robust locking, remote-control automation, and custom finishes from nearly 200 standard designs.",
        "serviceType": [
          "Sliding Garage Door Design",
          "Sliding Garage Door Manufacturing",
          "Sliding Garage Door Installation",
          "Space-Efficient Garage Solutions"
        ],
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "category": "Garage Door Services"
      }
    ]
  },
  "/products/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/products/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Products",
            "item": "https://secure-house.co.uk/products/"
          }
        ]
      },
      {
        "@type": "CollectionPage",
        "@id": "https://secure-house.co.uk/products/#webpage",
        "name": "Security Products",
        "url": "https://secure-house.co.uk/products/",
        "description": "Browse Secure House's complete range of UK-engineered security products including high-security doors, windows, grilles, shutters, and garage doors for residential and commercial properties.",
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://secure-house.co.uk/#website",
          "name": "Secure House",
          "url": "https://secure-house.co.uk/"
        }
      },
      {
        "@type": "OfferCatalog",
        "@id": "https://secure-house.co.uk/products/#catalog",
        "name": "Secure House Product Catalogue",
        "url": "https://secure-house.co.uk/products/",
        "description": "Complete catalogue of Secure House security products including high-security doors, profile doors, panic room doors, windows, grilles, shutters, and garage doors.",
        "itemListElement": [
          {
            "@type": "OfferCatalog",
            "name": "Security Doors",
            "url": "https://secure-house.co.uk/doors/"
          },
          {
            "@type": "OfferCatalog",
            "name": "Security Windows",
            "url": "https://secure-house.co.uk/windows/"
          },
          {
            "@type": "OfferCatalog",
            "name": "Grilles & Shutters",
            "url": "https://secure-house.co.uk/grilles-shutters/"
          },
          {
            "@type": "OfferCatalog",
            "name": "Garage Doors",
            "url": "https://secure-house.co.uk/garage-doors/"
          }
        ],
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/"
        }
      }
    ]
  },
  "/security-levels/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/security-levels/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Security Levels",
            "item": "https://secure-house.co.uk/security-levels/"
          }
        ]
      },
      {
        "@type": "WebPage",
        "@id": "https://secure-house.co.uk/security-levels/#webpage",
        "name": "Security Levels & Ratings Guide",
        "url": "https://secure-house.co.uk/security-levels/",
        "description": "Learn about security levels and ratings for doors and windows. Covers PAS 24 light protection, RC3 and RC4 (EN 1627) resistance classes, FB4 and FB6 (EN 1522) ballistic ratings, acoustic insulation up to 45 dB, and 200,000+ cycle testing standards.",
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://secure-house.co.uk/#website",
          "name": "Secure House",
          "url": "https://secure-house.co.uk/"
        },
        "publisher": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/"
        }
      }
    ]
  },
  "/gallery/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://gallery.secure-house.co.uk/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Gallery",
            "item": "https://gallery.secure-house.co.uk/"
          }
        ]
      },
      {
        "@type": "CollectionPage",
        "@id": "https://gallery.secure-house.co.uk/#webpage",
        "name": "Secure House Project Gallery",
        "url": "https://gallery.secure-house.co.uk/",
        "description": "Visual portfolio showcasing completed high-security installations across residential and commercial properties, including residential doors, commercial doors, windows, lead glass, curved glass, shutters, grilles, full-house projects, and new builds.",
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://secure-house.co.uk/#website",
          "name": "Secure House",
          "url": "https://secure-house.co.uk/"
        },
        "publisher": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/"
        }
      },
      {
        "@type": "ImageGallery",
        "@id": "https://gallery.secure-house.co.uk/#gallery",
        "name": "Security Installation Gallery",
        "url": "https://gallery.secure-house.co.uk/",
        "description": "High-resolution visual showcase of Secure House's bespoke security installations, filterable by category including residential doors, commercial specialist doors, windows, shutters, grilles, and full-house new-build integrations.",
        "creator": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization"
        }
      }
    ]
  },
  "/projects/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/projects/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Projects",
            "item": "https://secure-house.co.uk/projects/"
          }
        ]
      },
      {
        "@type": "CollectionPage",
        "@id": "https://secure-house.co.uk/projects/#webpage",
        "name": "Security Projects & Case Studies",
        "url": "https://secure-house.co.uk/projects/",
        "description": "Explore Secure House's completed security projects and case studies, featuring residential door projects, high-security windows, whole-house security shutters, bespoke garage doors, commercial projects, and full-house new-build integrations across the UK.",
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://secure-house.co.uk/#website",
          "name": "Secure House",
          "url": "https://secure-house.co.uk/"
        },
        "publisher": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/"
        }
      }
    ]
  },
  "/about-us/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/about-us/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "About Us",
            "item": "https://secure-house.co.uk/about-us/"
          }
        ]
      },
      {
        "@type": "AboutPage",
        "@id": "https://secure-house.co.uk/about-us/#webpage",
        "name": "About Secure House",
        "url": "https://secure-house.co.uk/about-us/",
        "description": "Learn about Secure House Ltd (Company No. 09440776), a UK specialist providing 360-degree design, manufacture, and installation of bespoke high-security architectural solutions for residential and commercial properties.",
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://secure-house.co.uk/#website",
          "name": "Secure House",
          "url": "https://secure-house.co.uk/"
        },
        "mainEntity": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "legalName": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "description": "UK specialist provider offering a 360-degree design, manufacture, and installation service for bespoke high-security doors, windows, grilles, shutters, and garage doors. Focusing on physical structural integrity with luxury aesthetics for homeowners, self-builders, architects, and property developers.",
          "address": [
            {
              "@type": "PostalAddress",
              "name": "Head Office & Showroom",
              "streetAddress": "Unit 20, Progress Park, Ribocon Way",
              "addressLocality": "Luton",
              "postalCode": "LU4 9UR",
              "addressCountry": "GB"
            },
            {
              "@type": "PostalAddress",
              "name": "London Meeting Office",
              "streetAddress": "3rd Floor, 207 Regent St, Mayfair",
              "addressLocality": "London",
              "postalCode": "W1B 4ND",
              "addressCountry": "GB"
            }
          ],
          "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday"
            ],
            "opens": "08:00",
            "closes": "18:00"
          },
          "areaServed": {
            "@type": "Country",
            "name": "United Kingdom"
          },
          "knowsAbout": [
            "High Security Doors",
            "Security Windows",
            "Security Grilles",
            "Security Shutters",
            "Garage Doors",
            "Panic Room Doors",
            "Bullet-Proof Doors",
            "Fire-Rated Doors"
          ]
        }
      }
    ]
  },
  "/trade/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/trade/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Trade",
            "item": "https://secure-house.co.uk/trade/"
          }
        ]
      },
      {
        "@type": "WebPage",
        "@id": "https://secure-house.co.uk/trade/#webpage",
        "name": "Trade Partnerships",
        "url": "https://secure-house.co.uk/trade/",
        "description": "Secure House trade partner programme for architects, property developers, builders, and construction professionals. Offering bespoke design, high-security compliance (EN 1627:2011, PAS 24), heritage and conservation solutions, trade pricing tiers, and fast turnaround.",
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://secure-house.co.uk/#website",
          "name": "Secure House",
          "url": "https://secure-house.co.uk/"
        }
      },
      {
        "@type": "Service",
        "@id": "https://secure-house.co.uk/trade/#service",
        "name": "Trade Security Product Supply and Installation",
        "url": "https://secure-house.co.uk/trade/",
        "description": "Secure House offers trade partnerships for architects, property developers, builders, and construction professionals, providing bespoke design and custom sizing, high-security compliance (EN 1627:2011, PAS 24), heritage/conservation solutions for listed buildings, commercial and smart integration, trade pricing tiers, and dedicated project consultations.",
        "serviceType": [
          "Trade Supply",
          "Trade Installation",
          "Architectural Security Consultation",
          "Contractor Security Solutions",
          "Heritage Property Security",
          "Bespoke Trade Partnerships"
        ],
        "audience": {
          "@type": "Audience",
          "audienceType": "Architects, Property Developers, Builders, Construction Professionals"
        },
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "category": "Trade Security Services"
      }
    ]
  },
  "/blog/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/blog/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Blog",
            "item": "https://secure-house.co.uk/blog/"
          }
        ]
      },
      {
        "@type": "Blog",
        "@id": "https://secure-house.co.uk/blog/#blog",
        "name": "Secure House Blog",
        "url": "https://secure-house.co.uk/blog/",
        "description": "Expert guides, security tips, and insights on high-security home improvements. Topics include choosing security doors, advanced locking mechanisms, bespoke architectural security, garage and outbuilding protection, project case studies, and technical guides.",
        "publisher": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://secure-house.co.uk/#website",
          "name": "Secure House",
          "url": "https://secure-house.co.uk/"
        }
      }
    ]
  },
  "/contact-us/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/contact-us/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Contact Us",
            "item": "https://secure-house.co.uk/contact-us/"
          }
        ]
      },
      {
        "@type": "ContactPage",
        "@id": "https://secure-house.co.uk/contact-us/#webpage",
        "name": "Contact Secure House",
        "url": "https://secure-house.co.uk/contact-us/",
        "description": "Get in touch with Secure House for security door, window, grille, and shutter enquiries. Request a consultation, quote, or site survey for your residential or commercial property.",
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://secure-house.co.uk/#website",
          "name": "Secure House",
          "url": "https://secure-house.co.uk/"
        },
        "mainEntity": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "contactPoint": [
            {
              "@type": "ContactPoint",
              "telephone": "+44 20 7859 4207",
              "email": "info@secure-house.co.uk",
              "contactType": "customer service",
              "areaServed": "GB",
              "availableLanguage": "English"
            }
          ],
          "address": [
            {
              "@type": "PostalAddress",
              "name": "Head Office & Showroom",
              "streetAddress": "Unit 20, Progress Park, Ribocon Way",
              "addressLocality": "Luton",
              "postalCode": "LU4 9UR",
              "addressCountry": "GB"
            },
            {
              "@type": "PostalAddress",
              "name": "London Meeting Office",
              "streetAddress": "3rd Floor, 207 Regent St, Mayfair",
              "addressLocality": "London",
              "postalCode": "W1B 4ND",
              "addressCountry": "GB"
            }
          ],
          "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday"
            ],
            "opens": "08:00",
            "closes": "18:00"
          }
        }
      }
    ]
  },
  "/doors/industrial-style-doors/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/doors/industrial-style-doors/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Doors",
            "item": "https://secure-house.co.uk/doors/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Industrial Style Doors",
            "item": "https://secure-house.co.uk/doors/industrial-style-doors/"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://secure-house.co.uk/doors/industrial-style-doors/#service",
        "name": "Industrial Style Security Door Design and Installation",
        "url": "https://secure-house.co.uk/doors/industrial-style-doors/",
        "description": "Secure House provides bespoke industrial and Crittall-style security door solutions for residential and commercial properties, including slim steel profile doors, steel-framed glazed partitions, contemporary entrance doors and custom steel door configurations.",
        "serviceType": [
          "Industrial Style Door Design",
          "Industrial Style Door Manufacturing",
          "Industrial Style Door Installation",
          "Crittall-Style Security Door Solutions",
          "Steel Profile Door Installation"
        ],
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "category": "Security Door Services"
      }
    ]
  },
  "/door-styles/victorian-doors/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/door-styles/victorian-doors/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Door Styles",
            "item": "https://secure-house.co.uk/door-styles/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Victorian Doors",
            "item": "https://secure-house.co.uk/door-styles/victorian-doors/"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://secure-house.co.uk/door-styles/victorian-doors/#service",
        "name": "Victorian Security Door Design and Installation",
        "url": "https://secure-house.co.uk/door-styles/victorian-doors/",
        "description": "Secure House provides bespoke Victorian-style security door solutions for heritage, conservation and period properties, including arched fanlight doors, stained glass security doors, ornate panel doors and traditional ironmongery with concealed steel-reinforced cores.",
        "serviceType": [
          "Victorian Door Design",
          "Victorian Door Manufacturing",
          "Victorian Door Installation",
          "Period Property Security Solutions",
          "Heritage Door Restoration"
        ],
        "provider": {
          "@type": "Organization",
          "@id": "https://secure-house.co.uk/#organization",
          "name": "Secure House Ltd",
          "url": "https://secure-house.co.uk/",
          "telephone": "+44 20 7859 4207",
          "email": "info@secure-house.co.uk",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Unit 20, Progress Park, Ribocon Way",
            "addressLocality": "Luton",
            "postalCode": "LU4 9UR",
            "addressCountry": "GB"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "category": "Security Door Services"
      },
      faqSchemaNode("https://secure-house.co.uk/door-styles/victorian-doors/", VICTORIAN_FAQS)
    ]
  },
  "/garage-doors/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://secure-house.co.uk/garage-doors/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Garage Doors",
            "item": "https://secure-house.co.uk/garage-doors/"
          }
        ]
      },
      {
        "@type": "CollectionPage",
        "@id": "https://secure-house.co.uk/garage-doors/#webpage",
        "name": "Security Garage Doors",
        "url": "https://secure-house.co.uk/garage-doors/",
        "description": "Browse Secure House's complete range of high-security garage doors including sectional, trackless, side-hinged and sliding garage doors. Custom-designed with robust security, insulated panels and automation compatibility.",
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://secure-house.co.uk/#website",
          "name": "Secure House",
          "url": "https://secure-house.co.uk/"
        },
        "about": {
          "@type": "Service",
          "@id": "https://secure-house.co.uk/garage-doors/#service",
          "name": "Security Garage Door Design and Installation",
          "description": "Secure House provides bespoke high-security garage door solutions for residential and commercial properties, including sectional overhead doors, trackless garage doors, side-hinged garage doors, sliding garage doors and automated garage door systems.",
          "serviceType": [
            "Sectional Garage Door Installation",
            "Trackless Garage Door Installation",
            "Side-Hinged Garage Door Installation",
            "Sliding Garage Door Installation",
            "Automated Garage Door Solutions"
          ],
          "provider": {
            "@type": "Organization",
            "@id": "https://secure-house.co.uk/#organization",
            "name": "Secure House Ltd",
            "url": "https://secure-house.co.uk/",
            "telephone": "+44 20 7859 4207",
            "email": "info@secure-house.co.uk",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Unit 20, Progress Park, Ribocon Way",
              "addressLocality": "Luton",
              "postalCode": "LU4 9UR",
              "addressCountry": "GB"
            }
          },
          "areaServed": {
            "@type": "Country",
            "name": "United Kingdom"
          },
          "category": "Garage Door Services"
        }
      },
      faqSchemaNode("https://secure-house.co.uk/garage-doors/", GARAGE_DOORS_FAQS)
    ]
  }
};

export function getPageSchema(path: string): Record<string, any> | undefined {
  const normalized = path.endsWith("/") ? path : `${path}/`;
  const withoutTrailing = path.replace(/\/$/, "");
  return PAGE_SCHEMAS[normalized] || PAGE_SCHEMAS[withoutTrailing] || PAGE_SCHEMAS[path];
}
