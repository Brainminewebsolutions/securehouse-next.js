import Link from "next/link";
import { Buttons, DataTable, Head, P, Section } from "@/components/seo-content/SeoBlocks";

export default function Specification() {
  return (
    <Section tone="cream">
      <Head eyebrow="Specification guide" title="Communal flat entrance doors: what to specify" />
      <P>
        A communal entrance door is used many times a day by residents, visitors and deliveries, so it is worth settling
        the specification before choosing the look. Use this table as a checklist when you brief us or compare quotes for
        communal flat entrance doors.
      </P>
      <DataTable
        head={["Item", "What to decide", "Options to discuss"]}
        rows={[
          [
            "Fire rating",
            "Whether the door forms part of a fire compartment, and the rating the fire risk assessment calls for.",
            "FD30 fire resistance, designed to hold back fire for at least 30 minutes.",
          ],
          [
            "Locking",
            "How secure the entrance must be and who holds keys or fobs.",
            "Multi-point locking with manganese plates against drilling, deadbolts, keyed locks.",
          ],
          [
            "Door closer",
            "How the door returns to the locked position after each use.",
            "A closer matched to the weight of the door and the amount of traffic.",
          ],
          [
            "Access control",
            "How residents and visitors are let in.",
            "Electronic access systems and intercom, planned around any system already installed.",
          ],
          [
            "Accessibility",
            "Who uses the entrance, including wheelchair users and people with limited strength.",
            "Clear opening width, threshold detail, handle type and opening force.",
          ],
          [
            "Glazing",
            "How much light and visibility the hallway needs.",
            "Partially glazed vision panels or a fully glazed door.",
          ],
        ]}
      />
      <P>
        Individual flats off a shared hallway may call for a different door from the main entrance. See our{" "}
        <Link href="/doors/high-security-doors/">high security doors</Link> for flat and private entrances, and{" "}
        <Link href="/doors/bespoke-doors/">bespoke doors</Link> where the building needs a particular size or period
        design. You can compare protection classes on the <Link href="/security-levels/">security levels page</Link>.
      </P>
      <Buttons
        links={[
          { href: "/projects/", label: "View our door projects" },
          { href: "/contact-us/", label: "Ask us about your building", ghost: true },
        ]}
      />
    </Section>
  );
}
