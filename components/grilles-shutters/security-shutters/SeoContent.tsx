import Link from "next/link";
import { Bullets, Head, P, Section } from "@/components/seo-content/SeoBlocks";
import styles from "@/components/seo-content/SeoBlocks.module.css";

export default function SeoContent() {
  return (
    <>
      <Section>
        <div className={styles.narrow}>
          <Head title="Security shutters for windows" />
          <P>
            <strong>Security shutters for windows</strong> cover ground-floor glazing, the entry point most burglars try first. A closed shutter removes the easy route through the glass and hides what is inside. Window shutters can be fitted to new or existing openings and sit neatly above the frame when open.
          </P>
        </div>
      </Section>

      <Section tone="cream">
        <div className={styles.narrow}>
          <Head title="Manual or electric operation" />
          <P>
            Shutters can be manual or electric operated. Manual shutters suit smaller openings and simple installations. Electric operated shutters open and close from a switch or remote, which suits large windows, shopfronts and anyone who wants to secure the property quickly.
          </P>
        </div>
      </Section>

      <Section>
        <div className={styles.narrow}>
          <Head title="Custom colours and visual appeal" />
          <P>
            A shutter should protect the building without spoiling it. Our shutters offer a choice of custom colours so the finish matches your frames, doors and brickwork, which keeps the visual appeal of the building intact.
          </P>
        </div>
      </Section>

      <Section tone="cream">
        <div className={styles.narrow}>
          <Head title="What our shutters offer" />
          <Bullets
            items={[
              "Strong slats that resist forced entry.",
              "Made-to-measure fit for windows and doors.",
              "Manual or electric operation.",
              "Custom colours and finishes.",
            ]}
          />
          <P>
            To protect the rest of the property, see our <Link href="/doors/high-security-doors/">high security doors</Link>, <Link href="/garage-doors/">secure garage doors</Link>, <Link href="/doors/bespoke-doors/">bespoke doors</Link> and <Link href="/door-styles/victorian-doors/">Victorian style doors</Link>.
          </P>
        </div>
      </Section>

      <Section>
        <div className={styles.narrow}>
          <Head title="Shop security shutters" />
          <P>
            Shop security shutters protect glazing and entrances outside trading hours. A roller shutter door or window shutter with powder coated slats resists weather and daily wear, and electric operation makes opening and closing quick for staff.
          </P>
        </div>
      </Section>

      <Section tone="cream">
        <div className={styles.narrow}>
          <Head title="Window security shutters: manual and electric controls" />
          <P>
            Window security shutters can have manual operating gear, such as a crank, or a motor. With a motor, ask about a manual override so the shutter can still be opened in a power cut. Smooth operation depends on accurate measuring and fitting, and maximum security on the slats, guide rails and locking working together.
          </P>
        </div>
      </Section>
    </>
  );
}
