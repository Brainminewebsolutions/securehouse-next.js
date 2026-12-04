// FAQ copy for the rewritten SEO pages. Each list feeds BOTH the visible
// accordion (components/seo-content/SeoBlocks.tsx FaqAccordion) and the
// FAQPage JSON-LD in lib/page-schemas.ts, so the two always match exactly.

export type Faq = { question: string; answer: string };

export function faqSchemaNode(url: string, faqs: Faq[]) {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    "url": url,
    "mainEntity": faqs.map((f) => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": { "@type": "Answer", "text": f.answer },
    })),
  };
}

export const GARAGE_DOORS_FAQS: Faq[] = [
  {
    question: "What is a secure garage door?",
    answer: "A secure garage door is built to resist forced entry, using strong materials, reinforced locking and a tight fit around the opening.",
  },
  {
    question: "Are roller garage doors secure?",
    answer: "Yes. Roller garage doors have slatted construction that is hard to lift or cut, and good models include concealed locking.",
  },
  {
    question: "Can I have an electric secure garage door?",
    answer: "Yes. Electric operation is available, usually with a rolling code remote that prevents copying.",
  },
  {
    question: "How do I measure for a new garage door?",
    answer: "Measure the opening width and height at several points and check the headroom above. The team can confirm measurements before production.",
  },
  {
    question: "What are the main types of garage doors?",
    answer: "The main types are sectional, side hinged, up and over, and roller doors. Sectional and side hinged doors are two of the most popular choices for homes.",
  },
  {
    question: "How long does garage door installation take?",
    answer: "Fitting a single garage door usually takes about a day. Made-to-measure doors need a lead time for manufacture beforehand.",
  },
  {
    question: "Do I need planning permission for a new garage door?",
    answer: "Replacing a door with a similar one rarely needs permission. Listed buildings and conservation areas often have rules, so check with your local council.",
  },
  {
    question: "Which garage door is the most secure?",
    answer: "Security depends on the panel strength, locking system and installation. Look for multi-point locking and solid construction.",
  },
  {
    question: "Can garage doors be insulated?",
    answer: "Yes. Double-skin insulated panels reduce heat loss and noise, which helps if the garage is attached to your home.",
  },
];

export const SECTIONAL_FAQS: Faq[] = [
  {
    question: "What is a sectional garage door?",
    answer:
      "It is a garage door made from horizontal panels that slide up tracks and sit flat against the ceiling when open.",
  },
  {
    question: "Are sectional garage doors secure?",
    answer: "Yes. Panels run in fixed tracks and lock firmly, which makes them hard to force or lift.",
  },
  {
    question: "Are sectional garage doors insulated?",
    answer: "Most are. Double-skin panels with an insulating core reduce heat loss and noise.",
  },
  {
    question: "How much headroom does a sectional garage door need?",
    answer:
      "They need some headroom for the tracks, which varies by door and track type. Our surveyor will confirm what your garage needs.",
  },
  {
    question: "Can a sectional garage door be automated?",
    answer: "Yes. Sectional doors suit electric operators and can be controlled by remote or app.",
  },
  {
    question: "How do I choose a sectional garage door seller?",
    answer: "Choose a supplier that surveys your opening, makes doors to measure and handles installation.",
  },
  {
    question: "How long do sectional garage doors last?",
    answer:
      "With regular maintenance, a quality sectional door can last for many years. Springs, seals and operators need periodic checks.",
  },
];

export const SIDE_HINGED_FAQS: Faq[] = [
  {
    question: "What are side hinged garage doors?",
    answer: "They are garage doors with two leaves that swing outward on hinges, like a pair of front doors.",
  },
  {
    question: "Are side hinged garage doors secure?",
    answer:
      "Yes. Steel construction, strong hinges and multi-point locking give good protection against forced entry.",
  },
  {
    question: "Can side hinged garage doors be automated?",
    answer: "Yes. Electric operators can be fitted to open and close the doors automatically.",
  },
  {
    question: "Are side hinged garage doors suitable for period homes?",
    answer:
      "Yes. Their traditional appearance suits older properties and conservation-style settings. Check local rules in conservation areas.",
  },
  {
    question: "Can side hinged garage doors be insulated?",
    answer: "Yes. Insulated panels are available and reduce heat loss and noise.",
  },
  {
    question: "How much space do side hinged garage doors need?",
    answer: "They need clear space outside so the leaves can open fully. This depends on the door width.",
  },
  {
    question: "Can I replace my old up and over door with side hinged doors?",
    answer: "Often yes, subject to your opening and structure. A site survey will confirm what’s possible.",
  },
];

export const BESPOKE_DOORS_FAQS: Faq[] = [
  {
    question: "What are bespoke doors?",
    answer: "Bespoke doors are made to order to your size, style and finish, rather than chosen from a fixed size range.",
  },
  {
    question: "How do I measure internal doors for a made to measure order?",
    answer: "Measure the opening height and width at three points, check the frame is square and note the wall thickness. Send the measurements so the team can confirm them.",
  },
  {
    question: "How long does a bespoke door take to make?",
    answer: "Lead times vary, so we do not quote one figure for every door. The timeline depends on the design, glazing and finish, and is confirmed when the drawing is approved.",
  },
  {
    question: "Can I order fire doors as bespoke doors?",
    answer: "Yes, fire doors can be made to measure. Confirm the required fire rating before ordering.",
  },
  {
    question: "What is a bespoke front door?",
    answer: "It is a front door made specifically for your property, with custom size, design, finish and security features.",
  },
  {
    question: "Are bespoke doors more secure than standard doors?",
    answer: "They can be. You choose the construction, locking and security level to match your needs.",
  },
  {
    question: "How do I choose between bespoke door manufacturers?",
    answer: "Look for a manufacturer that offers in-house production, accurate surveys, clear specifications and professional installation.",
  },
  {
    question: "Can bespoke doors fit unusual openings?",
    answer: "Yes. This is one of the main reasons to choose bespoke, as the door is made to the exact opening.",
  },
  {
    question: "What materials can a bespoke door be made from?",
    answer: "Options include steel, aluminium, wood and glass. Security doors are often built on a steel frame and finished with timber cladding or veneer, with laminated security glass where the design is glazed.",
  },
  {
    question: "What affects the cost of a bespoke door?",
    answer: "Size, design, materials, protection level, glazing, locking, hardware, finish and installation all affect the price. We confirm the cost once the specification is agreed.",
  },
  {
    question: "Do you install bespoke doors?",
    answer: "Yes. Secure House handles design, manufacture, supply and installation, so one team is responsible for your door from the first measurements to fitting.",
  },
];

// High security and communal doors. A blank line starts a new paragraph and
// lines beginning "- " form a list.
export const HIGH_SECURITY_FAQS: Faq[] = [
  {
    question: "What is a security front door?",
    answer: "A security front door is built to resist forced entry, with a reinforced door leaf and frame, multipoint locking and, where glazed, security glass.",
  },
  {
    question: "What does PAS 24 mean?",
    answer: "PAS 24 is a UK test standard for how well a door resists attempts to force it. A door tested to PAS 24 has passed a set of realistic attack tests.",
  },
  {
    question: "Are secure front doors better than upvc doors?",
    answer: "A high security door generally resists force better than a standard upvc door, because of its heavier construction and stronger locking hardware.",
  },
  {
    question: "Can secure front doors be made to measure?",
    answer: "Yes. A made-to-measure door fits the opening exactly, which improves both security and weather sealing.",
  },
  {
    question: "What should I know about security doors?",
    answer: "A security door is far more than an accessory. The best bespoke versions are steel doors with timber cladding. They do not stand out. Instead, they blend in with the area and suit heritage settings.\n\nThe highest quality ones protect your home from intruders. They are insulated, weather-tight, air-tight and soundproof. This keeps you and your loved ones safe and cosy inside. They also look fantastic. They offer real kerb appeal and add value to your house.\n\nAt Secure House we make some of the most popular models in the UK. Looking for an advanced, high quality door that offers safety and peace of mind? Want to keep warm in colder months? Our doors are a strong choice.\n\nThey offer excellent value, a good security level, soundproofing and thermal performance. Fire and smoke resistant options can be fitted where needed. We also offer a separate range of steel fire doors. Even so, our standard safety doors can give great protection.\n\nStandart is one example. It is a truly bespoke door with unlimited design, colour and finish options. Choose single or double leaves, side or upper panels, and inward or outward opening. The result is unique to your home.",
  },
  {
    question: "What are security doors, and why do I need one for my home or business?",
    answer: "They are specialised doors designed to make your property safer. Durable materials and advanced locks help deter burglars and intruders. Fitting one helps protect your family, belongings and property. It also lowers the risk of a break-in.",
  },
  {
    question: "Are security doors only suitable for residential properties, or can they be used in commercial settings as well?",
    answer: "They are versatile and suit both homes and businesses. They are a valuable addition for firms that hold valuable assets. They add a layer of protection outside working hours.",
  },
  {
    question: "How do security doors differ from standard doors in terms of construction and materials?",
    answer: "They are built with sturdier materials, such as steel frames and solid cores. This makes them more resistant to forced entry. Most also have multi-point locking and reinforced hinges. Standard doors are usually made mainly for looks. They may not offer the same level of protection.",
  },
  {
    question: "Can I customise the design of my front doors to match my property’s aesthetics?",
    answer: "Yes, most suppliers offer customisation. You can choose from various styles, colours and finishes. This keeps the door in character with your architecture and improves kerb appeal.",
  },
  {
    question: "Are security doors weather-resistant and suitable for all climates?",
    answer: "Yes. Unlike a normal door, a quality secure model is designed to cope with varied weather. Insulation provides thermal and weatherproofing benefits. Your home stays comfortable and secure all year.",
  },
  {
    question: "Do security doors also offer soundproofing benefits?",
    answer: "Many do, including steel designs, thanks to solid construction and insulation layers. They may not remove all outside noise. They can reduce it noticeably, giving a quieter and calmer home.",
  },
  {
    question: "Are security doors difficult to install, and can they replace my existing doors?",
    answer: "Trained installers fit each one so that it sits correctly and gives full protection. It can be your main front entrance door. It can also work alongside other doors to add security.",
  },
  {
    question: "Do security doors come with warranty coverage?",
    answer: "Most reputable suppliers offer a warranty on their products. Terms and length vary, so ask for the details before you buy.",
  },
  {
    question: "Can security doors be fire-resistant as well?",
    answer: "Some steel options have fire-resistant features. They can be specified to meet set fire safety standards. Discuss your fire safety needs with your supplier early.",
  },
  {
    question: "How can I choose the right security door for my property?",
    answer: "Consider your security needs, design preferences and budget. A specialist can assess your property. They can then recommend a solution that meets your needs.\n\nInvesting in a high quality door is a proactive step. It protects your property and gives peace of mind to your family or business.\n\nHave a question about improving home security? Request a quote online using the form below. We will help you choose a front door or other safety solution for your home.",
  },
  {
    question: "What are the best front doors for security in the UK?",
    answer: "No single door is best for every property. Look for a reinforced leaf and frame, multi-point locking and reinforced hinges. Match the protection class to your risk. Use trained installers.",
  },
  {
    question: "What do the LS1, RC3 and RC4 security levels mean?",
    answer: "They are protection levels you can choose from at Secure House. LS1 is the light security level. RC classes come from the EN 1627 burglary resistance standard. A higher number means more resistance. RC4 can also be combined with FB4 or FB6 ballistic protection.",
  },
  {
    question: "Can a high security door look like a period front door?",
    answer: "Yes. The security construction sits within the door. You can choose Victorian, Georgian, Edwardian or modern styling. Panels, glazing, colour and hardware can match your property.",
  },
  {
    question: "What affects the price of a security door?",
    answer: "Each door is made to order. Price depends on size, design, protection level, glazing, locking, hardware and finish. A free consultation is the quickest way to get a figure.",
  },
];

export const COMMUNAL_FAQS: Faq[] = [
  {
    "question": "Why are communal entrance doors important?",
    "answer": "Communal entrance doors are crucial for security and safety within a building. They help control access, ensuring that only authorised individuals can enter, and provide a barrier against potential security threats."
  },
  {
    "question": "What type of locks should communal entrance doors have?",
    "answer": "Communal entrance doors should be equipped with secure locks, such as deadbolts or electronic access control systems. These locks should meet or exceed industry standards for security."
  },
  {
    "question": "Can I get additional keys for the communal entrance door?",
    "answer": "Typically, building management or a designated authority controls access to additional keys for communal entrance doors. This is done to maintain security and ensure only authorised individuals have access. Please contact your building management for information on obtaining additional keys."
  },
  {
    "question": "What should I do if I lose my key or access card for the communal entrance door?",
    "answer": "If you lose your key or access card, it’s essential to report it to your building management immediately. They will guide you through the process of getting a replacement and may take security measures to protect the building during the interim."
  },
  {
    "question": "What should I do if I notice a problem with the communal entrance door, such as a broken lock or loose handle?",
    "answer": "Promptly report any issues you notice with communal entrance doors to your building management. They will arrange for repairs or maintenance to address the problem and maintain the security of the building."
  },
  {
    "question": "Can I allow guests or delivery personnel to enter the building through the communal entrance doors?",
    "answer": "While it’s generally acceptable to allow guests or delivery personnel into the building, it’s important to exercise caution. Always ensure that you know the person you’re allowing in, and do not prop the door open for extended periods, as this compromises security."
  },
  {
    "question": "Is it necessary to keep communal entrance doors closed at all times?",
    "answer": "Yes, communal entrance doors should be kept closed to maintain security. Leaving them open or propped open can allow unauthorised access and compromise the safety of residents."
  },
  {
    "question": "How often are communal entrance doors maintained?",
    "answer": "Maintenance schedules for communal entrance doors vary but should be conducted regularly to ensure they function correctly. Building management typically oversees maintenance and should communicate the schedule to residents.\n\n- Lock inspection: monthly\n- Lubrication of locks: quarterly\n- Door hinge inspection: quarterly\n- Weatherstripping check: annually\n- Door frame inspection: annually\n- Access control system check: twice a year\n- Security camera inspection: twice a year"
  },
  {
    "question": "How can I improve the security of communal entrance doors?",
    "answer": "To enhance security, consider installing security cameras or intercom systems. Additionally, follow building rules and security protocols, and report any suspicious activity promptly."
  },
  {
    "question": "What should I specify for a communal flat entrance door?",
    "answer": "Start with the fire rating your building needs, then the locking, door closer, access control, glazing and access requirements. Note how many people use the entrance each day, as this affects the hardware."
  },
  {
    "question": "Do communal entrance doors need to be fire doors?",
    "answer": "A door that forms part of a fire compartment within the building must be a fire door. Your building’s fire risk assessment should confirm which doors this applies to and the rating each one needs."
  },
  {
    "question": "Can a communal entrance door work with access control or an intercom?",
    "answer": "Yes. Options include deadbolts, keyed locks and electronic access systems. Tell us which system the building already uses so the door and locks can be specified around it."
  },
  {
    "question": "Can communal entrance doors have glazing?",
    "answer": "Yes. You can choose a partially glazed door with vision panels or a fully glazed design. Glazing lets residents see who is on the other side and brings daylight into the hallway."
  }
];

export const ARCHED_DOORS_FAQS: Faq[] = [
  {
    question: "What are arched doors?",
    answer:
      "Arched doors have a curved or rounded head instead of a flat header. They are made to the exact size of your opening in semi-circular, gothic, segmental or elliptical profiles.",
  },
  {
    question: "What is the difference between an arched door and a standard front door?",
    answer:
      "An arched door features a curved or rounded top profile (semi-circular, segmental or gothic) rather than the flat header of a standard rectangular door. This gives it a distinctive, architecturally rich appearance suited to both period and contemporary properties.",
  },
  {
    question: "Can you fit an arched door into an existing rectangular opening?",
    answer:
      "Yes. In most cases, an arched door frame can be installed into an existing rectangular opening, with the arched head formed within the new frame. Our team will assess your existing opening during a free site visit and advise on the best approach.",
  },
  {
    question: "Are arched doors secure?",
    answer:
      "Yes. Every arched door includes a reinforced steel frame, 12-point multi-point locking, anti-drill manganese plating and toughened glass, and is made to EN 1627:2011 and PAS 24 security standards.",
  },
  {
    question: "Do arched doors suit modern homes?",
    answer:
      "Yes. While arched doors have a strong heritage association, they are increasingly chosen for contemporary properties where architects and homeowners want to add sculptural warmth and character. We produce arched doors across all profiles to suit any architectural style.",
  },
  {
    question: "Can I add stained glass to an arched door?",
    answer:
      "Yes. We offer a full range of glazing options for arched doors, including decorative and stained glass panels, which can be set into the arch head, the sidelights or within the door leaf itself.",
  },
  {
    question: "Can an arched door be made fire resistant?",
    answer:
      "Yes. Fire-rated arched doors are available on request, depending on your requirements.",
  },
  {
    question: "How long does it take to make and install an arched door?",
    answer:
      "Lead times depend on the specification and profile complexity. We will agree a clear, confirmed production and installation timeline with you before any work begins.",
  },
  {
    question: "What affects the cost of arched doors?",
    answer:
      "Size, arch profile, security level, glazing, materials, finish, hardware and installation all affect the price. We confirm the cost once the specification is agreed.",
  },
  {
    question: "Do you install arched doors?",
    answer:
      "Yes. Secure House handles design, manufacture, supply and installation, so one team is responsible for your door from the first measurements to fitting.",
  },
];

// Door style and shutter pages (Semrush content update).
export const GEORGIAN_FAQS: Faq[] = [
  {
    question: "What is a Georgian style front door?",
    answer: "A Georgian style front door follows the design of doors from the Georgian period: symmetrical raised panels, a fanlight or transom above, and simple ironmongery. The proportions are classic and balanced.",
  },
  {
    question: "Which panel design is most common on a Georgian front door?",
    answer: "Six raised panels is the best-known pattern. Four-panel versions are also common, particularly where the opening is narrower.",
  },
  {
    question: "Can a Georgian front door be high security?",
    answer: "Yes. A Georgian door can be built with a reinforced frame, multipoint locking and security glazing while keeping its traditional look.",
  },
  {
    question: "Do Georgian doors suit period and listed properties?",
    answer: "They are designed for period homes. For a listed building, check with your conservation officer before choosing a design or material.",
  },
  {
    question: "Can I choose the colour of my Georgian door?",
    answer: "Yes. Doors are made to measure and finished in custom colours that suit the house and its surroundings.",
  },
  {
    question: "What makes a Georgian door “grand”?",
    answer: "Grand Georgian doors from Secure House elevate the traditional style with larger dimensions, refined detailing, and decorative glazing. They are designed to make a bold statement at the entrance of period homes or premium modern properties.",
  },
  {
    question: "Are Georgian doors suitable for modern homes?",
    answer: "Yes, Secure House ensures that Georgian doors work beautifully in modern settings. Their classic symmetry and timeless appeal can enhance kerbside charm, while modern materials and finishes guarantee durability, insulation, and security.",
  },
  {
    question: "What materials are Georgian doors made from?",
    answer: "At Secure House, Georgian doors are available in high-quality solid timber and modern composite materials. This combination preserves traditional aesthetics while offering excellent durability, weather resistance, and security.",
  },
];

export const FRENCH_FAQS: Faq[] = [
  {
    question: "What are French entry doors?",
    answer: "French entry doors are double doors with large glazed panels, used as a front or garden entrance. They let in more light than a solid single door.",
  },
  {
    question: "Are French entry doors secure?",
    answer: "They can be. Look for multipoint locking on both leaves, security glazing and a reinforced frame.",
  },
  {
    question: "Can French entry doors be made to measure?",
    answer: "Yes. Made-to-measure doors fit the opening exactly, which improves both security and weather sealing.",
  },
];

export const SECURITY_SHUTTERS_FAQS: Faq[] = [
  {
    question: "What are security roller shutters?",
    answer: "Security roller shutters are strong slatted barriers that roll down over a window or door to stop forced entry. They roll up into a box above the opening when not in use.",
  },
  {
    question: "Can I fit security shutters on windows?",
    answer: "Yes. Security shutters for windows can be fitted to most openings, and are made to measure for the exact size.",
  },
  {
    question: "Should I choose manual or electric shutters?",
    answer: "Choose manual for small openings and simple installs. Choose electric for large or hard-to-reach openings, or if you want quick operation from a switch or remote.",
  },
  {
    question: "Can security shutters be coloured to match my building?",
    answer: "Yes. Custom colours are available so the shutters match your frames and facade.",
  },
  {
    question: "How do roller shutters improve home protection?",
    answer: "Closed shutters act as a physical barrier that deters intruders and reinforces vulnerable entry points. They also reduce outside noise and help manage light and heat inside the home.",
  },
  {
    question: "What are domestic shutters?",
    answer: "Domestic shutters are designed for residential use. They combine strong security features with finishes that complement the home.",
  },
  {
    question: "Are these shutters suitable for homes across the UK?",
    answer: "Yes. Domestic shutters are available across the UK and can be made to fit any window or door size, whether you live in a high-crime area or simply want an extra layer of protection.",
  },
  {
    question: "What are high security shutters and why choose them?",
    answer: "High security shutters are built for extra strength and durability. They often carry higher resistance ratings, such as Class III or above, with tamper-resistant locking and strong aluminium or steel construction.",
  },
  {
    question: "Can roller shutters be automated?",
    answer: "Yes. You can choose electric or smart-controlled operation, including remote control, timers, wireless control or integration with a home automation system.",
  },
  {
    question: "Do roller shutters help with insulation and energy efficiency?",
    answer: "Yes. A closed shutter traps a layer of air between itself and the window or door. This helps reduce heat loss in winter and heat gain in summer.",
  },
];

export const VICTORIAN_FAQS: Faq[] = [
  {
    question: "What is a Victorian style front door?",
    answer: "A Victorian style front door has raised panels, a tall profile and often decorative glass in the upper section. It follows the look of doors built between the 1830s and 1900s.",
  },
  {
    question: "Can Victorian front doors be high security?",
    answer: "Yes. A Victorian door can include multipoint locking mechanisms, a reinforced frame and security glazing while keeping its traditional appearance.",
  },
  {
    question: "What glass suits a Victorian door?",
    answer: "Stained, leaded and etched glass are the most common choices. Pick a pattern that matches other period features in the house.",
  },
  {
    question: "Are Victorian doors energy efficient?",
    answer: "New Victorian style doors can be. An insulated core and good seals reduce heat loss compared with an older door.",
  },
  {
    question: "Can I get a Victorian external door made to measure?",
    answer: "Yes. A made-to-measure door fits the opening exactly, which improves security and weather sealing.",
  },
  {
    question: "Why choose Secure House for a period entrance door?",
    answer: "Our shop offers a wide selection of interior security doors. Each has a distinctive look and keeps its strength and security.\n\nWe pay close attention to every door for a period house. It should match your vision in both function and appearance.\n\nWe believe a period door should be affordable. That is why we offer a wide range of products. They are designed to meet different front door security needs.\n\nIf you have questions about our products, contact our team. We will get in touch as soon as possible.",
  },
  {
    question: "What is the history behind this door style?",
    answer: "You may wonder why this style is still so popular for secure, stylish homes. The answer lies in its rich history.\n\nThe style has graced British homes for well over a hundred years. It has stood the test of time and is still loved across the country.\n\nThe Victorian era ran from 1837 to 1901. It was all about grandeur, luxury and magnificence. The same feeling carried through to household doors.\n\nA front door became a way to make a bold statement. It showed visitors the strong presence of the home.\n\nSocial mobility also grew during this period. People paid more attention to first impressions. This shaped how they dressed, behaved and presented their homes.\n\nFront doors followed suit, with prestige that set the tone for visitors.\n\nBrass details and door furniture often enhanced the frame and panelling. Glazed doors with intricate glasswork added beauty. They also brought light into the hall.\n\nThe style shaped architecture and new inventions too. It favoured rich detail without letting function slip.",
  },
  {
    question: "What is considered a Victorian door set?",
    answer: "It is a distinct door style that began in the period from 1837 to 1901. Its features aim for an eye-catching, rich look. This is often achieved with stained glass, glazed sections and crisp timber panels.",
  },
  {
    question: "Can I choose a traditional paint colour?",
    answer: "Yes. A well chosen colour improves the look of your front door. It can also carry your interior theme through to the outside.\n\nThis was common in Victorian times and still is today. The choice of paint colours is now far wider. That makes it easier to personalise your new front door.",
  },
  {
    question: "Can this style secure internal doors as well as front doors?",
    answer: "Yes, it can. A key reason is the very strong wood used to make external doors in this style. Extra elements further strengthen the panels and other parts during manufacture.\n\nThe same approach can be applied indoors. Tell us which openings you want to protect. We can then suggest a suitable construction, lock and finish for each one.",
  },
  {
    question: "What materials are used to make these doors?",
    answer: "Many strong doors are built on a pine or oak base. Furniture is usually brass or another metal.\n\nPanels and other parts can be strengthened during manufacture. Stained glass may be used to create glazed doors. This lets in more natural light.",
  },
];
