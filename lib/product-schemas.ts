// Product nodes from the "Secure House - FAQ, Service, Product Schema" doc,
// merged into each page's @graph by getPageSchema(). Kept out of page-schemas.ts
// so editing or regenerating that file cannot drop them.

export const PRODUCT_SCHEMAS: Record<string, Record<string, any>> = {
  "/doors/panic-room-doors/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/doors/panic-room-doors/#product",
    "name": "Panic Room Door",
    "url": "https://secure-house.co.uk/doors/panic-room-doors/",
    "image": "https://secure-house.co.uk/legacy-assets/uploads/2025/01/paveikslas-27.webp",
    "description": "Looking for top-grade Safe Room or Panic Room Doors? Explore UK-engineered solutions for maximum security, durability and protection. Built to resist threats.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  },
  "/doors/bullet-proof-doors/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/doors/bullet-proof-doors/#product",
    "name": "Bulletproof Door",
    "url": "https://secure-house.co.uk/doors/bullet-proof-doors/",
    "image": "https://secure-house.co.uk/legacy-assets/uploads/2025/01/image-17.webp",
    "description": "Bulletproof doors from Secure House, designed to resist gunfire and forced entry for homes, safe rooms and high-risk commercial buildings, with bespoke sizes, styles and finishes.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  },
  "/doors/fire-resistant-doors/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/doors/fire-resistant-doors/#product",
    "name": "Fire Resistant Door",
    "url": "https://secure-house.co.uk/doors/fire-resistant-doors/",
    "image": "https://cvcjyzqakmgypkfycokv.supabase.co/storage/v1/object/public/gallery-images/glass-and-steel-fire-doors/1778567273393-ws7dtj9jm.webp",
    "description": "Fire resistant doors from Secure House, built with fire-rated materials, intumescent seals and certified glazing to contain fire and smoke in homes and commercial buildings.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  },
  "/doors/communal-entrance-doors/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/doors/communal-entrance-doors/#product",
    "name": "Communal Entrance Door",
    "url": "https://secure-house.co.uk/doors/communal-entrance-doors/",
    "image": "https://cvcjyzqakmgypkfycokv.supabase.co/storage/v1/object/public/gallery-images/communal-entrance-and-flat-doors/1778567949772-o1b55v3zi.webp",
    "description": "Secure communal entrance doors for apartment blocks and shared buildings, with secure locking and access control options to manage entry and protect residents.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  },
  "/garage-doors/side-hinged-garage-doors/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/garage-doors/side-hinged-garage-doors/#product",
    "name": "Side Hinged Garage Door",
    "url": "https://secure-house.co.uk/garage-doors/side-hinged-garage-doors/",
    "image": "https://secure-house.co.uk/legacy-assets/uploads/2025/02/paveikslas-85.webp",
    "description": "Side hinged garage doors in steel, aluminium or timber, with outward-opening panels that keep garage headroom free and optional automation for remote-controlled operation.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  },
  "/garage-doors/sectional-garage-doors/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/garage-doors/sectional-garage-doors/#product",
    "name": "Sectional Garage Door",
    "url": "https://secure-house.co.uk/garage-doors/sectional-garage-doors/",
    "image": "https://secure-house.co.uk/legacy-assets/uploads/2025/04/Garage-8-1.webp",
    "description": "Sectional and side sliding sectional garage doors with insulation options, a wide choice of panel designs and colours, and electric operators for remote-controlled opening.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  },
  "/doors/bespoke-doors/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/doors/bespoke-doors/#product",
    "name": "Bespoke Door",
    "url": "https://secure-house.co.uk/doors/bespoke-doors/",
    "description": "Bespoke front doors designed and engineered to order in steel, aluminium, wood and glass, with advanced locking systems and reinforced materials for added home security.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  },
  "/doors/high-security-doors/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/doors/high-security-doors/#product",
    "name": "High Security Door",
    "url": "https://secure-house.co.uk/doors/high-security-doors/",
    "image": "https://cvcjyzqakmgypkfycokv.supabase.co/storage/v1/object/public/gallery-images/high-security-doors/1790418211723.webp",
    "description": "High security steel doors with multi-point locking and reinforced hinges, available in bespoke styles, colours and finishes for residential and commercial properties.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  },
  "/doors/arched-doors/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/doors/arched-doors/#product",
    "name": "Arch Door",
    "url": "https://secure-house.co.uk/doors/arched-doors/",
    "image": "https://secure-house.co.uk/legacy-assets/uploads/2025/04/Arched-white-door.webp",
    "description": "Bespoke arch doors in semicircular, segmental and gothic profiles, with reinforced steel frames, 12-point multi-point locking and toughened glass, built to EN 1627:2011 and PAS 24.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  },
  "/doors/curved-glass-doors/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/doors/curved-glass-doors/#product",
    "name": "Curved Glass Door",
    "url": "https://secure-house.co.uk/doors/curved-glass-doors/",
    "image": "https://secure-house.co.uk/legacy-assets/uploads/2025/03/huge-glaze-security-doors-scaled.webp",
    "description": "Made-to-measure curved glass doors with reinforced steel frames, 12-point multi-point locking, toughened safety glass and thermally broken frames with double glazing as standard.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  },
  "/doors/stained-glass-doors/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/doors/stained-glass-doors/#product",
    "name": "Stained Glass Door",
    "url": "https://secure-house.co.uk/doors/stained-glass-doors/",
    "image": "https://secure-house.co.uk/legacy-assets/uploads/2025/03/Victorian_door_2_panels_glazed-scaled.webp",
    "description": "Stained glass and leaded glass doors with reinforced steel frames, 12-point multi-point locking and toughened or laminated safety glass, built to EN 1627:2011 and PAS 24.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  },
  "/grilles-shutters/security-shutters/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/grilles-shutters/security-shutters/#product",
    "name": "Security Shutters",
    "url": "https://secure-house.co.uk/grilles-shutters/security-shutters/",
    "image": "https://secure-house.co.uk/legacy-assets/uploads/2025/02/paveikslas-104.webp",
    "description": "Roller-style security shutters for windows, doors and openings, with high security options, electric or smart-controlled operation and a choice of colours and finishes.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  },
  "/door-styles/georgian-doors/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/door-styles/georgian-doors/#product",
    "name": "Georgian Door",
    "url": "https://secure-house.co.uk/door-styles/georgian-doors/",
    "image": "https://secure-house.co.uk/legacy-assets/uploads/2025/03/traditional-doors-scaled.webp",
    "description": "Georgian front doors in solid timber or composite, with symmetrical panels, fanlights and traditional door furniture, plus multi-point locking, reinforced frames and custom colours.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  },
  "/doors/profile-doors/unico-slim-line/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/doors/profile-doors/unico-slim-line/#product",
    "name": "Unico Slim-Line Security Door",
    "url": "https://secure-house.co.uk/doors/profile-doors/unico-slim-line/",
    "image": "https://secure-house.co.uk/legacy-assets/uploads/2025/01/e05363b5c4a74e30946e3b461c4b7af1-1.webp",
    "description": "Ultra-narrow sightline, all-steel door and framing system based on the Forster Unico profile. Features 100% steel construction, advanced thermal break insulation, and slim face widths maximising glass area. Suitable for contemporary and heritage projects.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  },
  "/doors/profile-doors/presto-bullet-proof/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/doors/profile-doors/presto-bullet-proof/#product",
    "name": "Presto Bullet-Proof Security Door",
    "url": "https://secure-house.co.uk/doors/profile-doors/presto-bullet-proof/",
    "image": "https://secure-house.co.uk/legacy-assets/uploads/2025/01/image-1-3.webp",
    "description": "High-security, slim-profile steel door system using the Forster Janisol Presto profile. Non-thermally broken system prioritising supreme structural strength and ballistic performance with narrow sightlines and sleek minimalist aesthetic.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  },
  "/doors/profile-doors/fuego-fire/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/doors/profile-doors/fuego-fire/#product",
    "name": "Fuego Fire-Rated Security Door",
    "url": "https://secure-house.co.uk/doors/profile-doors/fuego-fire/",
    "image": "https://secure-house.co.uk/legacy-assets/uploads/2025/01/4d0579977ac230a82282af825fe6a93b-1.webp",
    "description": "High-performance fire-rated steel profile door system based on Forster Fuego Light. Narrow steel profiles with expansive glass areas, flush-mounted design, and fire ratings from EI30 up to EI120. Multifunctional with smoke control, burglar resistance, bullet resistance, and sound insulation up to 47 dB.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  },
  "/door-styles/edwardian-doors/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/door-styles/edwardian-doors/#product",
    "name": "High Security Edwardian Door",
    "url": "https://secure-house.co.uk/door-styles/edwardian-doors/",
    "image": "https://secure-house.co.uk/legacy-assets/uploads/2025/04/Edwardian-Grey-door-with-side-panels-scaled.webp",
    "description": "Custom-crafted period Edwardian-style security doors featuring four-panel layouts with rectangular glazed and stained glass configurations. Combines historical aesthetics with hidden steel-reinforced cores, multi-point locking, and certified RC2/RC3 protection levels.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  },
  "/door-styles/french-doors/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/door-styles/french-doors/#product",
    "name": "High Security French Door",
    "url": "https://secure-house.co.uk/door-styles/french-doors/",
    "image": "https://secure-house.co.uk/legacy-assets/uploads/2025/03/IMG_8873-scaled.webp",
    "description": "Elegant double-door configurations combining classic French door aesthetics with high-security engineering. Features multi-point locking, anti-drill/anti-snap cylinders, reinforced astragals, and specialist laminated, toughened, or bullet-resistant glazing.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  },
  "/windows/high-security-steel-windows/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/windows/high-security-steel-windows/#product",
    "name": "High Security Steel Window",
    "url": "https://secure-house.co.uk/windows/high-security-steel-windows/",
    "image": "https://secure-house.co.uk/legacy-assets/uploads/2025/02/021._stel_security_window.webp",
    "description": "Bespoke steel window systems with maximum forced-entry resistance. Inherently rigid steel frames, advanced security glazing options including P6B and ballistic-rated glass, integrated multi-point locking, and sleek elegant profiles for contemporary and period properties.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  },
  "/windows/security-aluminium-windows/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/windows/security-aluminium-windows/#product",
    "name": "Security Aluminium Window",
    "url": "https://secure-house.co.uk/windows/security-aluminium-windows/",
    "image": "https://secure-house.co.uk/legacy-assets/uploads/2025/02/shucko_windows_new-3.webp",
    "description": "High-performance aluminium security window systems engineered to European security standards (ENV 1627, WK1–WK4/RC classes). Concealed security mechanisms within sleek frames, customisable shapes, and RAL powder-coated finishes.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  },
  "/grilles-shutters/colllabsible-grilles/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/grilles-shutters/colllabsible-grilles/#product",
    "name": "Collapsible Security Grille",
    "url": "https://secure-house.co.uk/grilles-shutters/colllabsible-grilles/",
    "image": "https://secure-house.co.uk/legacy-assets/uploads/2025/02/paveikslas-97.webp",
    "description": "Heavy-duty retractable concertina steel lattice gates for windows and patio doors. High-grade galvanised steel or aluminium with powder-coated finishes, security ratings up to SR4/LPS 1175, multi-point locking with anti-drill/anti-pick cylinders. Fold neatly out of sight when not in use.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  },
  "/garage-doors/tracless-garage-doors/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/garage-doors/tracless-garage-doors/#product",
    "name": "Trackless Garage Door",
    "url": "https://secure-house.co.uk/garage-doors/tracless-garage-doors/",
    "image": "https://secure-house.co.uk/legacy-assets/uploads/2025/02/Group-329.webp",
    "description": "Innovative garage doors with no ceiling tracks — mechanism housed in the upper beam with overlapping panel and counterweight system. Saves overhead space with minimal headroom required (~200mm). Customisable in various colours, styles, and materials.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  },
  "/garage-doors/sliding-garage-doors/": {
    "@type": "Product",
    "@id": "https://secure-house.co.uk/garage-doors/sliding-garage-doors/#product",
    "name": "Sliding Garage Door",
    "url": "https://secure-house.co.uk/garage-doors/sliding-garage-doors/",
    "image": "https://secure-house.co.uk/legacy-assets/uploads/2025/04/side-sliding-garage-door.webp",
    "description": "Side-sliding sectional garage doors with panels that travel along the side wall. Ideal for limited driveway space or restricted headroom. Insulated panels for temperature regulation, nearly 200 standard designs plus custom options, and robust locking mechanisms with automation compatibility.",
    "brand": {
      "@type": "Brand",
      "name": "Secure House"
    }
  }
};
