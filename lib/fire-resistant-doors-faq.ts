// Single source of truth for the fire resistant doors FAQ. Used by the
// visible accordion (components/doors/fire-resistant-doors/FireDoorFaq.tsx)
// and by the FAQPage JSON-LD in lib/page-schemas.ts, so the schema always
// matches the on-page text exactly (a Google requirement).

export type Faq = { question: string; answer: string };

export const FIRE_DOOR_FAQS: Faq[] = [
  {
    question: "What are fire resistant doors?",
    answer:
      "Fire resistant doors are certified doorsets that hold back fire, heat and smoke for a set time, such as 30 or 60 minutes. They give people time to escape and slow the spread of fire between rooms or homes.",
  },
  {
    question: "Do flats need fire resistant front doors?",
    answer:
      "Yes. In most multi-occupancy buildings the flat entrance door must be a fire door, usually FD30S, with a self-closing device. The exact requirement depends on the building's fire strategy.",
  },
  {
    question: "What fire rating do fire resistant front doors for flats need?",
    answer:
      "Most flat entrance doors need FD30S (30 minutes, smoke sealed). Some taller or higher-risk buildings need FD60. Check your building's fire risk assessment.",
  },
  {
    question: "What does the “S” in FD30S mean?",
    answer:
      "The “S” means the door has smoke seals fitted. They limit smoke passing through the gaps around the door.",
  },
  {
    question: "How do fire resistant doors work?",
    answer:
      "Their cores resist heat, and intumescent seals expand when hot to seal the gaps. Cold smoke seals block smoke, and a self-closer shuts the door.",
  },
  {
    question: "How are fire resistant doors different from normal doors?",
    answer:
      "Normal doors burn through quickly and let smoke pass. Fire resistant doors are tested as a full assembly with fire-rated cores, frames, seals, hinges and closers.",
  },
  {
    question: "Can a fire resistant door also be a security door?",
    answer:
      "Yes. Fire resistant doors can be specified with high-security locking and reinforced construction, depending on the door type and certification.",
  },
  {
    question: "Are fire resistant doors required to have a self-closing device?",
    answer:
      "Flat entrance doors and communal fire doors normally need one. A fire door that stays open cannot do its job.",
  },
  {
    question: "Can fire doors have glass panels?",
    answer:
      "Yes, but only with certified fire-resistant glazing, so the door keeps its rating.",
  },
  {
    question: "How often should fire resistant doors be checked?",
    answer:
      "In England, flat entrance doors in buildings over 11 metres need annual checks, and communal fire doors need checks every three months. Check any fire door for damaged seals, gaps and a faulty closer.",
  },
];
