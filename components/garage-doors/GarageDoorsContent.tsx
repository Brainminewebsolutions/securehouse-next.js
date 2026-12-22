import Link from "next/link";
import { GARAGE_DOORS_FAQS } from "@/lib/seo-faqs";
import { Bullets, Buttons, Cards, Conclusion, DirectAnswer, FaqAccordion, Head, P, Section, Split, Steps, TypeCards } from "@/components/seo-content/SeoBlocks";

import styles from "@/components/seo-content/SeoBlocks.module.css";

const U = "/legacy-assets/uploads";

export default function GarageDoorsContent() {
  return (
    <>
      <div style={{ paddingTop: 40 }}>
        <DirectAnswer>
          A <strong>secure garage door</strong> protects more than your car. Many garages hold tools, bikes and equipment,
          and they often connect to the house. Our <strong>secure garage doors</strong> are built to resist forced entry,
          and each is made to measure for the opening.
        </DirectAnswer>
      </div>

      <Split
        eyebrow="Garage doors"
        title="Choosing the Right Garage Doors for Your Property"
        img={{ src: `${U}/2025/02/Mask-group-7-1.webp`, alt: "Secure garage door fitted to a UK home", width: 771, height: 936 }}
        tag="Supplied and fitted by specialists"
        sticky
      >
        <P lead>
          Garage doors do three jobs: they secure your vehicles and belongings, insulate the space, and shape how your
          property looks from the street. A garage is often the largest opening in a home, so a weak door is an easy way
          in.
        </P>
        <P>We supply made-to-measure garage doors, including sectional, side hinged and roller options, with professional garage door installation included.</P>
      </Split>

      <Section tone="cream">
        <Head eyebrow="Our range" title="Garage Door Types We Supply" />
        <TypeCards
          items={[
            {
              title: "Sectional garage doors",
              text: "Panels rise vertically and sit flat along the ceiling. They suit drive-up access and give the most usable space.",
              img: { src: `${U}/2025/03/Mask-group-9.webp`, alt: "Sectional garage door", width: 680, height: 900 },
              href: "/garage-doors/sectional-garage-doors/",
              label: "View sectional garage doors",
            },
            {
              title: "Side hinged garage doors",
              text: "Two leaves swing outward like a pair of doors. They suit period homes and garages used for walk-in access.",
              img: { src: `${U}/2025/03/Mask-group-27.webp`, alt: "Side hinged garage doors", width: 680, height: 900 },
              href: "/garage-doors/side-hinged-garage-doors/",
              label: "View side hinged garage doors",
            },
          ]}
        />
      </Section>

      <Section>
        <Head eyebrow="Installation" title="What Professional Garage Door Installation Includes" />
        <P>Correct garage door installation decides how well a door performs for years. A professional installation includes:</P>
        <Steps
          items={[
            "Site survey to measure the opening, headroom and side room",
            "Made-to-measure manufacture so the door fits the opening, not the other way round",
            "Fitting and alignment of tracks, hinges, seals and locks",
            "Automation setup, including remote operators and safety sensors where chosen",
            "Handover, where we show you how to use and maintain the door",
          ]}
        />
      </Section>

      <Section tone="cream">
        <Head eyebrow="Buyer checklist" title="What to Look For in a Garage Door" />
        <Cards
          items={[
            { title: "Security", text: "Multi-point locking and strong panels." },
            { title: "Insulation", text: "Insulated panels keep the garage warmer and quieter." },
            { title: "Safety", text: "Powered doors should have safety edges and obstacle detection." },
            { title: "Finish", text: "Colours and styles that suit your property." },
            { title: "Space", text: "The door type should match your headroom and driveway." },
          ]}
        />
      </Section>

      <Section>
        <div className={styles.narrow}>
          <Head title="Why a security garage door matters" />
          <P>
            A garage is a common entry point because the door is large and often lightly protected. A security garage
            door closes that gap. Strong materials, reinforced locking and a tight fit around the frame make it far
            harder to lift, pry or force.
          </P>
        </div>
      </Section>

      <Section tone="cream">
        <div className={styles.narrow}>
          <Head title="Roller garage doors" />
          <P>
            Roller garage doors coil into a compact box above the opening, which saves space inside and outside the
            garage. Their slatted construction is hard to cut or lift, and electric operation lets you open and close
            from your car.
          </P>
        </div>
      </Section>

      <Section>
        <div className={styles.narrow}>
          <Head title="High security features" />
          <Bullets
            items={[
              "Reinforced slats or panels that resist forced entry.",
              "Locking points that secure the door to the floor and frame.",
              "Electric operators with a rolling code remote.",
              "Auto-close timers, so a door open overnight is never a risk.",
            ]}
          />
        </div>
      </Section>

      <Section tone="cream">
        <div className={styles.narrow}>
          <Head title="Resisting forced entry" />
          <P>
            Forced entry usually targets the lock, the lift point or the gap at the base. A high security garage door
            addresses all three: the locking is concealed, the slats are strong and the bottom rail seats tightly on the
            floor.
          </P>
        </div>
      </Section>

      <Section>
        <div className={styles.narrow}>
          <Head title="Choosing a secure garage door" />
          <Bullets
            items={[
              "Measure the opening width and height, and check the headroom.",
              "Decide between manual and electric operation.",
              "Choose a finish that matches the house or business premises.",
              "Confirm the locking specification before ordering.",
            ]}
          />
          <P>
            For the rest of the property, see our <Link href="/grilles-shutters/security-shutters/">security shutters</Link>,{" "}
            <Link href="/doors/high-security-doors/">high security doors</Link>,{" "}
            <Link href="/doors/bespoke-doors/">bespoke doors</Link> and{" "}
            <Link href="/door-styles/georgian-doors/">Georgian doors</Link>.
          </P>
        </div>
      </Section>

      <Section tone="cream">
        <div className={styles.narrow}>
          <Head title="Security ratings, finishes and double garage doors" />
          <P>
            Ask which security ratings apply to the door and lock you are considering, and compare them with our <Link href="/security-levels/">security levels</Link>. Powder coated finishes resist weathering and can be matched to your front door.
          </P>
          <P>
            Wide openings and double doors need extra fixing points so the panels stay rigid. Getting the specification right gives peace of mind for the car, tools and the route into the house.
          </P>
        </div>
      </Section>

      <Section center>
        <Head title="Not Sure Where to Start?" />
        <P>
          Not sure where to start? Browse our <Link href="/door-styles/">door styles</Link> or compare our{" "}
          <Link href="/security-levels/">security levels</Link>.
        </P>
        <Buttons
          links={[
            { href: "/door-styles/", label: "Browse door styles" },
            { href: "/security-levels/", label: "Compare security levels", ghost: true },
          ]}
        />
      </Section>

      <FaqAccordion id="garage-doors-faq" faqs={GARAGE_DOORS_FAQS} />
      <Conclusion
        text="The right garage door keeps your belongings and your home safer. Secure House can specify the door, locking and finish for your opening. Request a quote to start."
        buttonLabel="Get a Free Quote"
      />
    </>
  );
}
