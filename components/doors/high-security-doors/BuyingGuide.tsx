import Link from "next/link";
import { Buttons, Cards, DataTable, Head, P, Section } from "@/components/seo-content/SeoBlocks";

export default function BuyingGuide() {
  return (
    <>
      <Section tone="cream">
        <Head eyebrow="Buying guide" title="Best front doors for security in the UK: what to look for" />
        <P>
          Comparing the best front doors for security UK homes can use? Look past the finish and ask what is inside. The
          leaf, frame, locking and fitting must work together. A strong door in a weak frame leaves an easy way in. So
          does a good lock in a thin panel.
        </P>
        <DataTable
          head={["", "Steel", "Composite", "Timber clad steel"]}
          rows={[
            [
              "Security",
              "Steel frame and leaf give the strongest base for multi-point locking and tested protection classes.",
              "Varies widely between products. Check the core, the locking and any test certificate.",
              "A steel structure inside a timber finish, so the security comes from the steel behind it.",
            ],
            [
              "Weight",
              "Heavy. Needs hinges and a frame designed to carry it.",
              "Usually lighter than a steel security door.",
              "Heavy, as it carries both the steel structure and the cladding.",
            ],
            [
              "Insulation",
              "Depends on the core. Our security doors use layers of rock wool of up to 60mm.",
              "Depends on the core material and the glazing.",
              "Depends on the core, with the timber finish added on top.",
            ],
            [
              "Maintenance",
              "Keep clean, check the finish and have locks and hinges serviced.",
              "Keep clean and check seals, locks and hinges.",
              "The timber finish needs periodic care, especially in exposed positions.",
            ],
          ]}
        />
        <P>
          Before you order, compare protection classes on our <Link href="/security-levels/">security levels guide</Link>.
          Confirm the number of locking points and who will survey and fit the door. For unusual sizes or designs, see
          our <Link href="/doors/bespoke-doors/">bespoke doors</Link>.
        </P>
      </Section>

      <Section>
        <Head eyebrow="Where they are fitted" title="Security doors for houses, flats and commercial buildings" />
        <Cards
          numbered={false}
          items={[
            {
              title: "Houses",
              text: (
                <>
                  Security front doors, back doors and side doors in Victorian, Georgian, Edwardian or contemporary
                  designs. Browse <Link href="/door-styles/">front door styles</Link>.
                </>
              ),
            },
            {
              title: "Flats and shared buildings",
              text: (
                <>
                  Individual flat doors, plus <Link href="/doors/communal-entrance-doors/">communal entrance doors</Link>{" "}
                  for the shared way in. Tell us if the opening needs a fire-rated door.
                </>
              ),
            },
            {
              title: "Commercial premises",
              text: "Front and internal security doors for shops, offices and stores that hold stock, tools or equipment. They matter most where nobody is on site overnight.",
            },
          ]}
        />
        <Buttons
          links={[
            { href: "/projects/", label: "See completed security door projects" },
            { href: "/contact-us/", label: "Contact our team", ghost: true },
          ]}
        />
      </Section>
    </>
  );
}
