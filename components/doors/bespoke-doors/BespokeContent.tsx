import Link from "next/link";
import Photo from "@/components/Photo";
import { BESPOKE_DOORS_FAQS } from "@/lib/seo-faqs";
import {
  Bullets,
  Cards,
  Checklist,
  Conclusion,
  DataTable,
  DirectAnswer,
  FaqAccordion,
  Head,
  P,
  Section,
  Steps,
} from "@/components/seo-content/SeoBlocks";
import styles from "@/components/seo-content/SeoBlocks.module.css";
import ProjectPhotos from "./ProjectPhotos";

export default function BespokeContent() {
  return (
    <>
      <DirectAnswer>
        Bespoke doors are designed and made to your exact opening instead of being picked from a standard range. You
        choose the size, style, materials, glazing, hardware and security level. Secure House designs, manufactures and
        installs each bespoke front door for homes and commercial properties across the UK.
      </DirectAnswer>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.split}`}>
          <div>
            <Head eyebrow="Made to order" title="What are bespoke doors?" />
            <P>
              A bespoke door starts with your property. We measure the opening, talk through how the entrance is used and
              what it needs to resist, then draw up a door to suit. The frame is made with the door, so older, wider,
              taller and arched openings can be fitted properly rather than packed out around a stock size.
            </P>
            <h3 className={styles.h3}>Why choose a bespoke front door?</h3>
            <P>A bespoke front door solves problems that standard doors can’t:</P>
            <Checklist
              items={[
                <><strong>Non-standard openings:</strong> older and unusual openings get an exact fit</>,
                <><strong>Matched style:</strong> the design suits your property’s character</>,
                <><strong>Higher security:</strong> choose the locking, construction and security level you need</>,
                <><strong>Custom finishes:</strong> colours, hardware and glazing of your choice</>,
                <><strong>Performance:</strong> built for insulation, acoustics and fire protection where required</>,
              ]}
            />
          </div>
          <div className={styles.media}>
            <Photo
              name="bespoke-bevelled"
              alt="Gloss black bespoke front door with bevelled panels, side lights and arched fanlight"
              sizes="(max-width: 900px) 100vw, 560px"
            />
          </div>
        </div>
      </section>

      <Section>
        <div className={styles.narrow}>
          <Head title="An extensive range of bespoke doors" />
          <P>
            Our <strong>bespoke doors</strong> are made to order, so the size, style and finish match your project. We
            offer an extensive range of door styles, including Georgian, Victorian and French designs, as well as fire
            doors and internal doors.
          </P>
        </div>
      </Section>

      <Section tone="cream">
        <div className={styles.narrow}>
          <Head title="Door styles" />
          <Bullets
            items={[
              "Georgian and Victorian styles for period homes.",
              "Contemporary designs with clean lines.",
              "Arched and French entry doors.",
            ]}
          />
          <P>
            See our <Link href="/door-styles/georgian-doors/">Georgian doors</Link>, <Link href="/door-styles/victorian-doors/">Victorian doors</Link> and{" "}
            <Link href="/doors/arched-doors/">arch doors</Link>.
          </P>
        </div>
      </Section>

      <Section>
        <div className={styles.narrow}>
          <Head title="Fire doors and internal doors" />
          <P>
            Fire doors protect escape routes and slow the spread of fire between rooms. We also make bespoke internal doors
            to suit your interior scheme. To measure internal doors correctly, record the height and width at three points,
            check the frame is square and note the thickness of the wall. Our team can confirm measurements before
            production.
          </P>
          <P>
            Read more about our <Link href="/doors/fire-resistant-doors/">fire resistant doors</Link>.
          </P>
        </div>
      </Section>

      <Section tone="cream">
        <Head eyebrow="Your specification" title="What you can customise" />
        <Cards
          items={[
            { title: "Size and shape", text: "Single or double doors, with side panels, top lights or an arched head, built around the measured opening." },
            { title: "Design", text: "Raised and moulded panels, flush or grooved faces, and glazed layouts from small vision panels to full height glass." },
            { title: "Colour and finish", text: "Painted finishes from matt to high gloss, or timber cladding and veneer, chosen to suit your property." },
            { title: "Locks and hardware", text: "Multi-point locking, handles, knockers, letterplates, automatic locking and biometric access options." },
            {
              title: "Security level",
              text: (
                <>
                  LS1, RC3, RC4 and RC4 with ballistic upgrades. See our <Link href="/security-levels/">security levels</Link>.
                </>
              ),
            },
            { title: "Fire and acoustic performance", text: "Fire-resistant construction and extra insulation where the opening calls for it." },
          ]}
        />
      </Section>

      <Section>
        <Head eyebrow="Choosing materials" title="Bespoke door materials compared" />
        <P>
          The face you see and the structure behind it can be different materials. Many security doors pair a steel frame
          with a timber finish, which keeps a traditional look while the strength comes from inside.
        </P>
        <DataTable
          head={["Material", "Why people choose it", "What to consider"]}
          rows={[
            ["Steel", "A strong structure for security, fire-resistant and ballistic specifications.", "Heavy, so the frame, hinges and fixing need to be designed for it."],
            ["Timber and timber cladding", "Natural grain and traditional detail that suits period and heritage properties.", "The finish needs periodic care, more so on exposed elevations."],
            ["Veneer", "A real wood appearance over a stable core.", "Best protected from standing water and strong weathering."],
            ["Aluminium", "Slim frame lines for contemporary and glazed designs.", "Confirm the thermal break and the locking for the security you need."],
            ["Glass", "Daylight in the hallway through vision panels, fanlights and side lights.", "Specify laminated security glass where the glazing is part of the protection."],
          ]}
        />
        <P>
          If security leads your brief, start with our <Link href="/doors/high-security-doors/">high security doors</Link>{" "}
          and choose the style afterwards. For the shared entrance to a block of flats, see{" "}
          <Link href="/doors/communal-entrance-doors/">communal entrance doors</Link>.
        </P>
      </Section>

      <Section tone="cream">
        <Head eyebrow="Budget" title="What affects the cost of a bespoke door" />
        <P>
          No two openings are the same, so a bespoke door is priced from its specification. These are the choices that
          move the figure most, and knowing your priorities early helps us put the budget where it matters.
        </P>
        <Cards
          items={[
            { title: "Size and configuration", text: "Wider and taller leaves, double doors, side panels and top lights use more material and more workshop time." },
            { title: "Security level", text: "A higher protection class changes the construction, locking and glazing. Ballistic upgrades add further to the build." },
            { title: "Design detail", text: "Mouldings, carved or curved panels, arched heads and decorative glazing take longer to make than a flush face." },
            { title: "Materials and finish", text: "Cladding, veneer, specialist paint finishes and laminated or decorative glass are each priced differently." },
            { title: "Hardware and access", text: "Handles, knockers, motorised or biometric locks and intercom links are selected to order." },
            { title: "Site and installation", text: "Access to the property, the condition of the opening and removal of the old door affect the fitting work." },
          ]}
        />
      </Section>

      <Section>
        <Head eyebrow="Timescales" title="Made to measure doors and lead time" />
        <P>
          Made to measure doors fit the opening exactly, which improves security, sealing and appearance. Lead time
          depends on the design and finish, so we do not quote one figure for every door. We confirm the timeline when
          you approve the drawing. Three things help to keep a
          project moving: deciding on glazing and hardware early, giving us access for the survey, and telling us about
          building work that could change the size of the opening.
        </P>
        <P>
          If your door is part of a renovation or new build, involve us before the opening is finished. Frame sizes,
          threshold height, cabling for access control and the surrounding brickwork or stone are far easier to plan than
          to alter later.
        </P>
      </Section>

      <Section>
        <Head eyebrow="Before your survey" title="Preparing your brief" />
        <P>
          You do not need drawings or exact measurements to start a conversation, but a little preparation makes the first
          consultation more useful. A photograph of the current entrance, taken straight on and from the street, shows the
          proportions, the surrounding brickwork or stone and the neighbouring windows that a new door should sit well
          with.
        </P>
        <P>
          Think about how the entrance is used. Note which way the door should open, whether you need a letterplate, how
          much daylight the hallway gets, and who needs a key. If the property is listed or in a conservation area, check
          with your local council before settling the design, as there may be rules on style, materials or colour.
        </P>
        <P>
          Finally, rank what matters most to you: security, appearance, warmth, noise reduction or fire resistance. Most
          doors can combine several of these, and knowing the order helps us recommend a construction that suits your
          opening and your budget without paying for features you will not use. Bring any reference photos of doors you
          like, along with colour samples if the finish needs to match existing windows, railings or a garage door.
        </P>
      </Section>

      <Section tone="cream">
        <Head eyebrow="How it works" title="Our process" />
        <Steps
          items={[
            <><strong>Consultation:</strong> we discuss your needs, your property, the style you like and the protection you want</>,
            <><strong>Survey and design:</strong> we measure the opening and agree the drawing, materials, glazing and hardware</>,
            <><strong>Manufacture:</strong> your door and frame are made to order</>,
            <><strong>Installation:</strong> trained installers fit the door and check that the locks and seals work as they should</>,
          ]}
        />
      </Section>

      <Section>
        <Head eyebrow="Our work" title="Bespoke door projects" />
        <P>
          A selection of made-to-measure entrances, from arched and period designs to wide contemporary double doors.
          Browse more on our <Link href="/projects/">projects page</Link>, or gather ideas from our{" "}
          <Link href="/door-styles/">door styles</Link>.
        </P>
        <ProjectPhotos />
      </Section>

      <section className={`${styles.section} ${styles.cream}`}>
        <div className={`${styles.wrap} ${styles.split} ${styles.splitReverse}`}>
          <div>
            <Head eyebrow="Choosing a supplier" title="Choosing between bespoke door manufacturers" />
            <P>
              Quotes for bespoke doors can look alike and describe very different products. When choosing between bespoke
              door manufacturers, look for:
            </P>
            <Checklist
              items={[
                "In-house design and manufacturing, not just resale",
                "A site survey to measure accurately",
                "Clear security and performance specifications in writing",
                "Professional installation by people who know the product",
                "Examples of past work in a style close to yours",
              ]}
            />
            <P>
              Ask what the door and frame are made of, how many locking points there are, which protection class applies
              and who deals with adjustments after fitting. You can <Link href="/contact-us/">contact our team</Link> or
              visit the Luton showroom to see construction and finishes for yourself.
            </P>
          </div>
          <div className={styles.media}>
            <Photo
              name="bespoke-glazed"
              alt="Gloss black bespoke double doors with glazed side panels in a white frame"
              sizes="(max-width: 900px) 100vw, 560px"
            />
          </div>
        </div>
      </section>

      <FaqAccordion id="bespoke-faq" faqs={BESPOKE_DOORS_FAQS} centered />
      <Conclusion
        text="Bespoke doors let you choose exactly what suits the building. Secure House will guide you from measurements to the finished door. Request a quote to begin."
        buttonLabel="Get a Free Consultation"
      />
    </>
  );
}
