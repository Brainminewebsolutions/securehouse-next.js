import Link from "next/link";
import { Bullets, Head, P, Section } from "@/components/seo-content/SeoBlocks";
import styles from "@/components/seo-content/SeoBlocks.module.css";

export default function SeoContent() {
  return (
    <>
      <Section>
        <div className={styles.narrow}>
          <Head title="What makes a secure front door" />
          <P>
            The best <strong>secure front doors</strong> combine four things:
          </P>
          <Bullets
            items={[
              "A reinforced door leaf and frame.",
              "Multipoint locking.",
              "Security glazing, if the door has glass.",
              "A tight, well-fitted installation.",
            ]}
          />
        </div>
      </Section>

      <Section tone="cream">
        <div className={styles.narrow}>
          <Head title="PAS 24 and security standards" />
          <P>
            PAS 24 is a specification from the British Standards Institution that tests how well a door resists attempts to force it. A door tested to PAS 24 has been put through realistic attack methods and passed. Ask whether the door you choose is tested to PAS 24 and which parts of the standard it meets.
          </P>
        </div>
      </Section>

      <Section>
        <div className={styles.narrow}>
          <Head title="High security doors compared with uPVC and composite doors" />
          <P>
            Many homes have upvc doors with a multipoint lock. They are widely used and affordable, but the door leaf and locking strength vary a lot. A high security door usually has a heavier core, a reinforced frame and stronger locking hardware. This makes forced entry much harder. A composite door sits between the two, so compare its core, frame and lock specification before you decide.
          </P>
          <P>
            Explore our <Link href="/door-styles/georgian-doors/">Georgian doors</Link> and <Link href="/door-styles/victorian-doors/">Victorian doors</Link>. Protect other openings with <Link href="/grilles-shutters/security-shutters/">security shutters</Link> and <Link href="/garage-doors/">secure garage doors</Link>.
          </P>
        </div>
      </Section>

      <Section tone="cream">
        <div className={styles.narrow}>
          <Head title="Secure steel doors and multi point locking systems" />
          <P>
            Secure steel doors use a steel frame and a steel-reinforced leaf to resist crowbars and repeated force. Multi point locking systems hold the leaf to the frame at several places at once, so an attack on one point is not enough to open the door.
          </P>
        </div>
      </Section>
    </>
  );
}
