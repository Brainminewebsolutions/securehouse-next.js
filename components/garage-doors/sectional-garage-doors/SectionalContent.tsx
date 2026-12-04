import Link from "next/link";
import { SECTIONAL_FAQS } from "@/lib/seo-faqs";
import { Buttons, Cards, Checklist, Conclusion, DataTable, FaqAccordion, Head, P, Section, Split } from "@/components/seo-content/SeoBlocks";

const U = "/legacy-assets/uploads";

export default function SectionalContent() {
  return (
    <>
      <Split
        eyebrow="How they work"
        title="What Is a Sectional Garage Door?"
        img={{ src: `${U}/2025/04/Garage-8-1-800x800.webp`, alt: "Sectional garage door fitted to a house", width: 800, height: 800 }}
        tag="Park right up to the door"
      >
        <P lead>
          A sectional garage door is made of horizontal panels joined by hinges. When it opens, the panels roll upward
          along tracks and rest flat against the ceiling. The door never swings outward, so you can park right up to it.
        </P>
      </Split>

      <Section tone="cream">
        <Head eyebrow="Benefits" title="Why Choose Sectional Garage Doors?" />
        <Cards
          items={[
            { title: "No swing-out space needed", text: "You can park close to the door." },
            { title: "Insulated panels", text: "Double-skin panels reduce heat loss and noise." },
            { title: "Strong security", text: "Panels lock into the tracks and resist forced lifting." },
            { title: "Easy automation", text: "Quiet, smooth electric operation." },
            { title: "Full opening width", text: "More usable space than many other door types." },
            { title: "Wide choice of finishes", text: "Colours and woodgrain effects to match your home." },
          ]}
        />
      </Section>

      <Split
        eyebrow="Buying from us"
        title="Sectional Garage Door Seller: What to Expect"
        img={{ src: `${U}/2025/04/sectional-garage-midrib-ryterna-eggshell-1-scaled.webp`, alt: "Insulated sectional garage door with midrib panels", width: 2560, height: 1920 }}
        reverse
      >
        <P>A good sectional garage door seller does more than ship a door. When you buy from us, you get:</P>
        <Checklist
          items={[
            "A free site survey and accurate measurements",
            "Doors made to your exact opening",
            "Professional fitting and alignment",
            "Advice on insulation, colour and automation",
          ]}
        />
      </Split>

      <Section tone="cream">
        <Head eyebrow="Compare suppliers" title="How to Choose Between Sectional Garage Door Providers" />
        <P>When comparing sectional garage doors providers, ask these questions:</P>
        <Checklist
          items={[
            "Is the door made to measure for your opening?",
            "Is installation included and carried out by trained fitters?",
            "Is the door CE or UKCA marked to EN 13241?",
            "Are safety features fitted to powered doors?",
            "What aftercare and maintenance support is offered?",
          ]}
        />
      </Section>

      <Section>
        <Head eyebrow="Side by side" title="Sectional Doors vs Other Garage Doors" />
        <DataTable
          head={["", "Sectional", "Side hinged"]}
          rows={[
            ["Opens", "Upward, flat to ceiling", "Outward, like a pair of doors"],
            ["Parking close to door", "Yes", "No, needs swing space"],
            ["Automation", "Excellent", "Possible"],
            ["Best for", "Drive-up garages", "Period homes, walk-in access"],
          ]}
        />
        <P>
          See the other option on our <Link href="/garage-doors/side-hinged-garage-doors/">side hinged garage doors</Link>{" "}
          page, or return to our <Link href="/garage-doors/">garage doors overview</Link>.
        </P>
        <Buttons
          links={[
            { href: "/garage-doors/side-hinged-garage-doors/", label: "Side hinged garage doors" },
            { href: "/garage-doors/", label: "Garage doors overview", ghost: true },
          ]}
        />
      </Section>

      <FaqAccordion id="sectional-faq" faqs={SECTIONAL_FAQS} />
      <Conclusion
        text="A sectional garage door gives you strong security, good insulation and smooth operation in one system. Secure House supplies and fits sectional garage doors made to measure for your property. Request your free quote today."
        buttonLabel="Get a Free Quote"
      />
    </>
  );
}
