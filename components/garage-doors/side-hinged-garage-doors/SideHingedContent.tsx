import Link from "next/link";
import { SIDE_HINGED_FAQS } from "@/lib/seo-faqs";
import { Bullets, Buttons, Cards, Checklist, Conclusion, FaqAccordion, Head, P, Section, Split } from "@/components/seo-content/SeoBlocks";

const U = "/legacy-assets/uploads";

export default function SideHingedContent() {
  return (
    <>
      <Split
        eyebrow="Traditional style"
        title="What Are Side Hinged Garage Doors?"
        img={{ src: `${U}/2025/02/paveikslas-85.webp`, alt: "Side hinged garage doors on a traditional property", width: 732, height: 825 }}
        tag="No tracks, no ceiling space"
      >
        <P lead>
          Side hinged garage doors open outward from the sides, like a pair of large front doors. They need no tracks or
          ceiling space, and they give a traditional look that suits older and period properties.
        </P>
      </Split>

      <Section tone="cream">
        <Head eyebrow="Benefits" title="Benefits of Side Hinged Garage Doors" />
        <Cards
          items={[
            { title: "Period character", text: "They suit traditional and heritage-style homes." },
            { title: "Easy walk-in access", text: "Open one leaf to step in without opening the whole door." },
            { title: "No headroom needed", text: "A good fit for garages with low ceilings." },
            { title: "Full ceiling space inside", text: "No tracks or hanging panels." },
            { title: "Strong security", text: "Steel construction and multi-point locking." },
            { title: "Flexible use", text: "Ideal for garages used as workshops, storage or gyms." },
          ]}
        />
      </Section>

      <Split
        eyebrow="Before you buy"
        title="Things to Consider"
        img={{ src: `${U}/2025/02/garage-with-large-wooden-door-that-says-number-2-1.webp`, alt: "Large side hinged wooden garage door", width: 1535, height: 579 }}
        reverse
      >
        <Bullets
          items={[
            "You need clear space outside for the doors to swing open",
            "Doors can be affected by heavy wind when open",
            "Parking right up against the door is not possible",
          ]}
        />
      </Split>

      <Section tone="cream" center>
        <Head eyebrow="Compare" title="Side Hinged vs Sectional" />
        <P>
          If you park close to the garage door or want powered operation, a{" "}
          <Link href="/garage-doors/sectional-garage-doors/">sectional garage door</Link> may suit you better. If you
          want a traditional look, easy walk-in access or have low headroom, side hinged is a strong choice. See all
          options on our <Link href="/garage-doors/">garage doors page</Link>.
        </P>
        <Buttons
          links={[
            { href: "/garage-doors/sectional-garage-doors/", label: "Sectional garage doors" },
            { href: "/garage-doors/", label: "All garage doors", ghost: true },
          ]}
        />
      </Section>

      <Section>
        <Head eyebrow="Make it yours" title="Finishes and Options" />
        <Checklist
          items={[
            "Choice of colours and finishes to match your front door",
            "Optional insulated panels",
            "Optional glazing or windows",
            "Optional automation for easier daily use",
          ]}
        />
        <P>
          Browse our <Link href="/door-styles/">door styles</Link> for inspiration.
        </P>
      </Section>

      <Section>
        <Head eyebrow="Construction" title="Steel Side Hinged Garage Doors: What to Check" />
        <P>
          Steel side hinged doors combine modern and traditional design. Ours are made to order from double skinned steel
          sections filled with PU foam, which insulates better than a single skin door.
        </P>
        <Bullets
          items={[
            "Door leaf layout: a 50/50 split or a custom split, hung left or right",
            "Pedestrian access: a narrower leaf can be enough for everyday use",
            "Locking: ask about shoot bolts at the top and bottom of the fixed leaf",
            "Door panels: choose a style and colour that suit the house",
            "Moving parts: hinges and locks are simpler to maintain than tracks and springs",
          ]}
        />
        <P>
          Side hinged doors offer a different balance from roller doors, which save driveway space but open the full
          width each time. For excellent security, choose a high quality frame, lock and fitting together.
        </P>
      </Section>

      <FaqAccordion id="side-hinged-faq" faqs={SIDE_HINGED_FAQS} />
      <Conclusion
        text="Side hinged garage doors combine a classic look, easy access and solid security. Secure House makes and fits side hinged garage doors to suit your property. Speak to our team for a free consultation."
        buttonLabel="Get a Free Consultation"
      />
    </>
  );
}
