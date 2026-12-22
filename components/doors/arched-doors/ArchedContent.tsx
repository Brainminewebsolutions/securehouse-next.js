import Link from "next/link";
import Photo from "@/components/Photo";
import { ARCHED_DOORS_FAQS } from "@/lib/seo-faqs";
import {
  Bullets,
  Cards,
  DataTable,
  FaqAccordion,
  Head,
  P,
  Section,
  Steps,
} from "@/components/seo-content/SeoBlocks";
import styles from "@/components/seo-content/SeoBlocks.module.css";

export default function ArchedContent() {
  return (
    <>
      <section className={`${styles.answer} ${styles.introBlock}`}>
        <div className={styles.wrap}>
          <P lead>
            An arched door does more than frame an entrance – it defines it. Whether you are restoring the character of a
            period property or creating a bold architectural focal point on a new build, a hand-built arched front door
            delivers a timeless elegance that no standard rectangular door can match.
          </P>
          <P>
            At Secure House, we design, manufacture and install arched doors from our UK facility in Luton – every
            profile, every dimension, every finish built to your exact specification. Each door combines the classic
            proportions of an arched entrance with the high-security engineering that modern homes and commercial
            properties demand.
          </P>
          <div className={styles.introImage}>
            <Photo
              name="arched-white"
              alt="White arched plank front door set in a red brick archway"
              sizes="(max-width: 600px) 100vw, 520px"
              priority
            />
          </div>
        </div>
      </section>

      <Section>
        <div className={styles.narrow}>
          <Head title="What are arched doors?" />
          <P>
            Arched doorway doors are made to follow the curve of the opening. A steel-reinforced arched door gives period
            character and peace of mind, and is an alternative to a standard composite door where the head is curved.
          </P>
          <P>
            An arched door, also called a round-top door, arched front door or curved front door, has a curved or rounded top profile rather
            than the flat header of a standard rectangular door. The most common arch profiles are:
          </P>
          <Bullets
            items={[
              <><strong>Semi-circular arch:</strong> a classic full half-circle head, widely seen on Georgian and Victorian properties</>,
              <><strong>Gothic or pointed arch:</strong> a distinctive V-shaped curve associated with period and ecclesiastical architecture</>,
              <><strong>Segmental arch:</strong> a subtle, flatter curve that adds elegance without the drama of a full semicircle</>,
              <><strong>Elliptical arch:</strong> a wider, oval-shaped curve popular in contemporary and Art Deco influenced properties</>,
            ]}
          />
          <P>
            At Secure House, we build all arch profiles – from a traditional semi-circular Victorian arch to a sleek
            modern segmental curve – entirely to your specification, from the dimensions of your opening to the finish on
            the frame.
          </P>
        </div>
      </Section>

      <section className={`${styles.section} ${styles.cream}`}>
        <div className={`${styles.wrap} ${styles.split} ${styles.stickySplit}`}>
          <div className={styles.splitText}>
            <Head title="The benefits of arched doors" />
            <h3 className={styles.h3}>Transforms your property’s first impression</h3>
            <P>
              Few design choices have a greater impact on kerb appeal than an arched front door. The sweeping profile signals
              craftsmanship and quality before a visitor has even crossed the threshold.
            </P>
            <h3 className={styles.h3}>The right choice for period properties</h3>
            <P>
              Arched openings are a feature of many Georgian, Victorian and Edwardian homes. A properly built arched door
              restores authentic character to a period property – without compromising on modern security, insulation or
              energy efficiency.
            </P>
            <h3 className={styles.h3}>A growing trend in contemporary architecture</h3>
            <P>
              The arch has made a strong return in modern residential design. A steel-framed, cleanly detailed arched door
              brings warmth and sculptural interest to an otherwise contemporary facade.
            </P>
            <h3 className={styles.h3}>Built precisely to your opening</h3>
            <P>
              No two arched openings are identical. Each door is manufactured to the precise dimensions of your specific
              opening – ensuring a perfect, draught-free, weather-tight fit from day one.
            </P>
            <h3 className={styles.h3}>High security built in as standard</h3>
            <P>
              Every arched door we produce includes our 12-point multi-point locking system, reinforced steel frame and
              anti-drill security plating. Strong design and genuine security are not a compromise – they come together in
              every door we build.
            </P>
          </div>
          <div className={`${styles.media} ${styles.stickyMedia}`}>
            <Photo
              name="arched-black"
              alt="Black arched front door with brass knocker in a white stone surround"
              sizes="(max-width: 900px) 100vw, 560px"
            />
          </div>
        </div>
      </section>

      <Section>
        <Head title="Arched door materials, profiles and customisation" />
        <Cards
          numbered={false}
          items={[
            { title: "Steel-framed arched doors", text: "Frames up to 115mm thick give our steel-framed arched doors the strength to resist forced entry from crowbars, hammers and heavy-duty tools, while keeping an elegant, refined appearance." },
            { title: "Glazing options", text: "Choose from clear, frosted, toughened, laminated, stained or decorative glass panels. Glazing can be incorporated into the arch head, side panels, or within the door leaf – or combined across all three for a fully glazed entrance." },
            { title: "Colours and finishes", text: "Available across the full RAL colour range, with powder coat, satin and gloss finish options. Timber-effect cladding is also available for properties where a warmer, more traditional look is required – without sacrificing the strength of a steel core." },
            { title: "Door hardware", text: "Hardware is chosen to suit your style – from period-inspired handles and knockers in brass, chrome or antique black, to contemporary lever handles and smart electronic locking systems." },
            {
              title: "Security level",
              text: (
                <>
                  LS1, RC3, RC4 and RC4 with ballistic upgrades. See our <Link href="/security-levels/">security levels</Link>.
                </>
              ),
            },
            { title: "Fire, thermal and acoustic performance", text: "Up to 60mm of rockwool insulation for thermal and acoustic performance, with fire-rated construction available on request." },
          ]}
        />
      </Section>

      <Section tone="cream">
        <Head title="Arched door materials compared" />
        <P>
          The face you see and the structure behind it can be different materials. Our arched doors pair a steel frame,
          from 100mm to 115mm thick, with the finish you choose, so a traditional look sits on top of real strength.
        </P>
        <DataTable
          head={["Material", "Why people choose it", "What to consider"]}
          rows={[
            ["Steel frame", "Structural strength that resists crowbars, drills and impact, with an elegant, refined profile.", "Heavy, so the hinges, fixings and opening must be designed for it."],
            ["Timber-effect cladding", "A warm, traditional look for period properties over a steel core.", "Choose the finish to suit the elevation and the surrounding brick or stone."],
            ["Powder-coated finish", "Any RAL colour in satin or gloss, durable in the UK climate.", "Agree the colour against samples, especially if it must match windows or railings."],
            ["Glass", "Daylight in the hallway through the arch head, side panels or door leaf.", "Specify toughened or laminated glass where the glazing is part of the protection."],
          ]}
        />
        <P>
          If security leads your brief, see our <Link href="/doors/high-security-doors/">high security doors</Link>. For a
          one-off design in any shape, see our <Link href="/doors/bespoke-doors/">bespoke doors</Link>. For the shared
          entrance to a block of flats, see{" "}
          <Link href="/doors/communal-entrance-doors/">communal entrance doors</Link>.
        </P>
      </Section>

      <Section>
        <div className={styles.narrow}>
          <Head title="Key features of arched doors" />
          <Bullets
            items={[
              <><strong>Genuine bespoke manufacture:</strong> every arched door built to your exact measurements and design preferences</>,
              <><strong>Over 200 designs:</strong> or supply your own design prepared by an architect</>,
              <><strong>12-point multi-point locking system:</strong> fitted across all arched door variants</>,
              <><strong>Reinforced steel frames:</strong> from 100mm to 115mm thick, resistant to crowbars, drills and impact</>,
              <><strong>Thermal and acoustic insulation:</strong> up to 60mm of rockwool</>,
              <><strong>Full range of hardware:</strong> handles, knockers, letterboxes and furniture matched to your arched door style</>,
              <><strong>Any RAL colour:</strong> powder coated for long-lasting durability in the UK climate</>,
              <><strong>Fire-rated and ballistic (bullet-resistant) options:</strong> available on request</>,
              <><strong>Hinged or pivot doors:</strong> engineered for smooth, reliable operation</>,
            ]}
          />
        </div>
      </Section>

      <Section tone="cream">
        <Head title="What affects the cost of arched doors" />
        <P>
          Every arched opening is different, so an arched door is priced from its specification. These choices move the
          figure most, and knowing your priorities early helps us put the budget where it matters.
        </P>
        <Cards
          items={[
            { title: "Size and arch profile", text: "Wider and taller doors, and more complex curves, use more material and more workshop time." },
            { title: "Security level", text: "A higher protection class changes the construction, locking and glazing. Ballistic upgrades add further to the build." },
            { title: "Glazing and design detail", text: "Decorative, stained or laminated glass in the arch head or side panels is priced differently from a solid leaf." },
            { title: "Materials and finish", text: "Timber-effect cladding, RAL colours and finish type all affect the price." },
            { title: "Hardware and access", text: "Handles, knockers and smart electronic locking are selected to order." },
            { title: "Site and installation", text: "The condition of the opening, access to the property and whether a rectangular opening needs an arched head formed in the new frame all affect the fitting work." },
          ]}
        />
      </Section>

      <Section>
        <div className={styles.narrow}>
          <Head title="How long do arched doors take to make?" />
          <P>
            Lead times depend on the arch profile, size, glazing, finish and security level, so we do not quote one figure
            for every door. We agree a confirmed production and installation timeline with you before any work begins.
            Deciding on glazing and hardware early, giving us access for the survey and telling us about building work
            that could change the opening all keep a project moving.
          </P>
          <P>
            If the arch is being built or altered in brick or stone, involve us before the masonry is finished. The curve
            of the head and the frame size are far easier to plan than to change later.
          </P>
        </div>
      </Section>

      <Section>
        <div className={styles.narrow}>
          <Head title="Preparing your brief" />
          <P>
            You do not need drawings to start a conversation. A photograph of the current entrance, taken straight on and
            from the street, shows the proportions, the surrounding brickwork or stone and the neighbouring windows. Note
            whether the opening is already arched or rectangular, which way the door should open and how much daylight the
            hallway gets.
          </P>
          <P>
            If the property is listed or in a conservation area, check with your local council before settling the design,
            as there may be rules on style, materials or colour. Finally, rank what matters most: security, appearance,
            warmth, noise reduction or fire resistance. Bring reference photos and colour samples if the finish needs to
            match existing windows or railings.
          </P>
        </div>
      </Section>

      <Section tone="cream">
        <Head title="Our process" />
        <Steps
          items={[
            <><strong>Consultation:</strong> we discuss your property, the arch profile and style you like and the protection you want</>,
            <><strong>Site survey and design:</strong> we assess and measure the opening, then agree the drawing, glazing and hardware</>,
            <><strong>Manufacture:</strong> your arched door and frame are made to order at our Luton facility</>,
            <><strong>Installation:</strong> trained installers fit the door and check that the locks and seals work as they should</>,
          ]}
        />
      </Section>

      <Section>
        <Head title="Arched door projects" />
        <P>
          A selection of arched entrances, from period doors beneath brick and stone arches to contemporary designs with
          arched fanlights. Browse more on our <Link href="/projects/">projects page</Link>, or gather ideas from our{" "}
          <Link href="/door-styles/">door styles</Link>.
        </P>
        <div className={styles.photoPair}>
          <Photo
            name="arched-fanlight"
            alt="Black front door with arched fanlight under a white portico"
            sizes="(max-width: 900px) 50vw, 400px"
          />
          <Photo
            name="bespoke-bevelled"
            alt="Gloss black bespoke front door with bevelled panels, side lights and arched fanlight"
            sizes="(max-width: 900px) 50vw, 400px"
          />
        </div>
      </Section>

      <Section tone="cream">
        <div className={styles.narrow}>
          <Head title="Who chooses arched doors?" />
          <Bullets
            items={[
              "Homeowners renovating or restoring a period property who want to match original architectural proportions",
              "Property developers working on high-end residential schemes who want to differentiate with strong architectural detail",
              "Architects and designers specifying premium entrance solutions for listed buildings or heritage-sensitive projects",
              "Commercial clients – hotels, restaurants, private members clubs – seeking an entrance that signals exclusivity",
              "New-build homeowners who want to introduce warmth and character to a clean, contemporary facade",
            ]}
          />
        </div>
      </Section>

      <Section>
        <div className={styles.narrow}>
          <Head title="Choosing between arched door manufacturers" />
          <P>
            Quotes for arched doors can look alike and describe very different products. When comparing arched door
            manufacturers, look for:
          </P>
          <Bullets
            items={[
              "In-house design and manufacturing, not just resale",
              "A site survey to measure the opening accurately",
              "Clear security and performance specifications in writing",
              "Professional installation by people who know the product",
              "Examples of past work in a style close to yours",
            ]}
          />
          <P>
            Ask what the door and frame are made of, how many locking points there are, which protection class applies and
            who deals with adjustments after fitting. You can <Link href="/contact-us/">contact our team</Link> or visit
            the Luton showroom to see construction and finishes for yourself.
          </P>
        </div>
      </Section>

      <FaqAccordion id="arched-faq" title="Arched doors – frequently asked questions" faqs={ARCHED_DOORS_FAQS} centered />
    </>
  );
}
