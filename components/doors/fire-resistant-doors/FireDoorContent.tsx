import Link from "next/link";
import styles from "./FireDoor.module.css";

// Page copy from the SEO brief. Images are the page's original photos
// (kept from the previous version of the page).
const IMG = "/legacy-assets/uploads/2025/01";

const RATINGS = [
  ["FD30 / FD30S", "Resists fire for 30 minutes. The “S” means smoke seals are fitted.", "Flat entrance doors, internal doors"],
  ["FD60 / FD60S", "Resists fire for 60 minutes.", "Higher-risk buildings, stairwells, plant rooms"],
  ["FD90 / FD120", "Resists fire for 90 to 120 minutes.", "Specialist and commercial compartments"],
];

const PARTS = [
  ["Door leaf", "built from fire-rated core materials"],
  ["Frame", "matched to the door and installed correctly"],
  ["Intumescent seals", "expand under heat to close the gaps"],
  ["Cold smoke seals", "block smoke at normal temperatures"],
  ["Fire-rated hinges and ironmongery", "tested for use on the door"],
  ["Self-closing device", "closes the door fully every time"],
  ["Fire-resistant glazing", "used for any viewing panel, so the rating is kept"],
];

const FLAT_DOOR_FEATURES = [
  "Hold back fire for at least 30 minutes (FD30) or 60 minutes (FD60) where the building requires it",
  "Limit smoke, which causes most fire casualties, through cold smoke seals",
  "Swell shut with intumescent strips when exposed to heat, sealing the gaps around the frame",
  "Close itself every time with a self-closing device",
  "Stay secure against forced entry",
];

const USES = [
  "Flat and apartment entrance doors",
  "Communal entrances, stairwells and corridors",
  "Houses with integral garages or loft conversions",
  "HMOs and student accommodation",
  "Commercial and mixed-use buildings",
];

const STEPS = [
  "Check the rating your building needs (FD30, FD60 or higher).",
  "Confirm certification for the complete doorset.",
  "Ask for smoke seals and a self-closer on any flat entrance door.",
  "Check the frame and installation. Poor fitting is a common reason fire doors fail inspection.",
  "Plan for maintenance. Seals, closers and gaps need regular checks.",
];

export default function FireDoorContent() {
  return (
    <>
      {/* Intro */}
      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.split}`}>
          <div>
            <span className={styles.eyebrow}>Certified fire protection</span>
            <h2 className={styles.h2}>Fire Resistant Doors Built to Protect Your Home</h2>
            <p className={`${styles.p} ${styles.lead}`}>
              Fire resistant doors are tested doorsets that hold back flames, heat and smoke for a set time, usually 30
              or 60 minutes. That time lets people evacuate and gives the fire service longer to arrive. For flats, the
              entrance door matters most because it separates your home from the communal escape route.
            </p>
            <p className={styles.p}>
              Secure House supplies certified fire resistant doors for flats, houses and mixed-use buildings. Each door
              combines fire protection with the security and finish you expect from a front door.
            </p>
          </div>
          <div className={styles.media}>
            <img
              src={`${IMG}/classiclinenew-1920x1080-1.webp`}
              alt="Black framed fire-rated glazed screen and doors in an industrial building"
              width={1535}
              height={750}
              loading="lazy"
            />
            <span className={styles.mediaTag}>Tested as a complete doorset</span>
          </div>
        </div>
      </section>

      {/* Why it matters */}
      <section className={`${styles.section} ${styles.cream}`}>
        <div className={`${styles.wrap} ${styles.split} ${styles.splitReverse} ${styles.stickySplit}`}>
          <div>
            <span className={styles.eyebrow}>Flats and apartments</span>
            <h2 className={styles.h2}>Why Fire Resistant Front Doors for Flats Matter</h2>
            <p className={styles.p}>
              Flats are built in “compartments” so a fire in one home does not spread to others. The fire resistant
              front doors for flats you choose are the weakest point in that compartment. They are also the door
              residents use to escape.
            </p>
            <p className={styles.p}>A compliant flat entrance door will:</p>
            <ul className={styles.checks}>
              {FLAT_DOOR_FEATURES.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p className={styles.p}>
              Each of these features has to work together. A fire rated door with the wrong frame, seals or hinges will
              not perform as tested.
            </p>
          </div>
          <div className={`${styles.media} ${styles.stickyMedia}`}>
            <img
              src={`${IMG}/officeline-1.webp`}
              alt="Fire-rated glazed partitions dividing an open-plan commercial space"
              width={1535}
              height={750}
              loading="lazy"
            />
            <span className={styles.mediaTag}>Most flat entrance doors need FD30S</span>
          </div>
        </div>
      </section>

      {/* Ratings */}
      <section className={styles.section}>
        <div className={styles.wrap}>
          <span className={styles.eyebrow}>Ratings</span>
          <h2 className={styles.h2}>Fire Resistance Ratings Explained</h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Rating</th>
                  <th scope="col">What it means</th>
                  <th scope="col">Typical use</th>
                </tr>
              </thead>
              <tbody>
                {RATINGS.map(([rating, meaning, use]) => (
                  <tr key={rating}>
                    <th scope="row">
                      <span className={styles.rating}>{rating}</span>
                    </th>
                    <td>{meaning}</td>
                    <td>{use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.p}>
            The right rating depends on your building’s height, layout and fire strategy. Our team can help you choose
            the right one.
          </p>
        </div>
      </section>

      {/* Components */}
      <section className={`${styles.section} ${styles.cream}`}>
        <div className={styles.wrap}>
          <span className={styles.eyebrow}>Every part counts</span>
          <h2 className={styles.h2}>What Makes a Door Genuinely Fire Resistant?</h2>
          <p className={styles.p}>A fire door is a complete assembly, and every part has to be certified:</p>
          <div className={styles.cards}>
            {PARTS.map(([name, text], i) => (
              <div className={styles.card} key={name}>
                <span className={styles.cardNum}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className={styles.h3}>{name}</h3>
                <p>{text.charAt(0).toUpperCase() + text.slice(1)}.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regulations */}
      <section className={styles.band} style={{ backgroundImage: `url(${IMG}/shadowline-1.webp)` }}>
        <div className={styles.wrap}>
          <span className={styles.eyebrow} style={{ color: "#cdbfb0" }}>
            The law
          </span>
          <h2 className={styles.h2}>Fire Resistant Doors and UK Fire Safety Regulations</h2>
          <p className={styles.p} style={{ color: "#e6e1db" }}>
            In England, flat entrance doors in buildings with two or more sets of domestic premises fall under the Fire
            Safety (England) Regulations 2022. In buildings over 11 metres, these regulations require responsible
            persons to check flat entrance doors every year and communal fire doors every three months. Approved
            Document B and the Regulatory Reform (Fire Safety) Order 2005 also set standards for fire doors in
            residential buildings.
          </p>
          <div className={styles.callout}>
            Always choose doors with third-party certification. This proves the whole doorset was tested to the
            required standard, not just one component.
          </div>
        </div>
      </section>

      {/* Where used */}
      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.split}`}>
          <div>
            <span className={styles.eyebrow}>Applications</span>
            <h2 className={styles.h2}>Where Fire Resistant Doors Are Used</h2>
            <ul className={styles.bullets}>
              {USES.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          </div>
          <div className={styles.media}>
            <img
              src={`${IMG}/visionline-1.webp`}
              alt="Fire-rated glass screens enclosing a meeting room in a converted industrial building"
              width={1535}
              height={750}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Security */}
      <section className={`${styles.section} ${styles.cream} ${styles.conclusion}`}>
        <div className={styles.wrap}>
          <span className={styles.eyebrow}>Fire and security</span>
          <h2 className={styles.h2}>Fire Safety Without Compromising Security</h2>
          <p className={styles.p}>
            Fire resistant doors from Secure House can be paired with high-security features, so you do not have to
            choose between protection from fire and protection from intruders. Browse our{" "}
            <Link href="/door-styles/">door styles</Link> to match your property, or see our{" "}
            <Link href="/security-levels/">security levels</Link> to choose the right protection. You can also view our
            completed <Link href="/projects/">projects</Link> or explore our full{" "}
            <Link href="/doors/">doors range</Link>.
          </p>
          <div className={styles.linkRow}>
            <Link className={styles.btn} href="/door-styles/">
              Explore door styles
            </Link>
            <Link className={styles.btnGhost} href="/security-levels/">
              Explore security levels
            </Link>
          </div>
        </div>
      </section>

      {/* Choosing */}
      <section className={styles.section}>
        <div className={styles.wrap}>
          <span className={styles.eyebrow}>Buyer checklist</span>
          <h2 className={styles.h2}>Choosing the Right Fire Resistant Door</h2>
          <ol className={styles.steps}>
            {STEPS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

/** Closing band shown after the FAQ. */
export function FireDoorConclusion() {
  return (
    <section className={`${styles.section} ${styles.navy} ${styles.conclusion}`}>
      <div className={styles.wrap}>
        <span className={styles.eyebrow}>Speak to our specialists</span>
        <h2 className={styles.h2}>Conclusion</h2>
        <p className={styles.p}>
          Choosing the right fire resistant doors protects your residents, your property and your legal position. Secure
          House supplies certified fire resistant front doors for flats that combine fire safety, smoke control and
          security. Speak to our specialists for a free consultation.
        </p>
        <div className={styles.linkRow}>
          <a className={styles.btn} href="#get-a-quote-trigger">
            Get a Free Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
