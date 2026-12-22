import Link from "next/link";
import { Bullets, Head, P, Section } from "@/components/seo-content/SeoBlocks";
import styles from "@/components/seo-content/SeoBlocks.module.css";

export default function SeoContent() {
  return (
    <>
      <Section>
        <div className={styles.narrow}>
          <Head title="What makes a Georgian front door" />
          <P>
            A Georgian front door is recognised by symmetry and restrained detail. Raised panels, a plain or glazed fanlight above, and simple brass or black ironmongery are typical. Georgian houses were built to balanced proportions, and the external door is the focal point of that balance. Panel design and the height-to-width ratio matter more than decoration.
          </P>
        </div>
      </Section>

      <Section tone="cream">
        <div className={styles.narrow}>
          <Head title="Georgian panel designs" />
          <Bullets
            items={[
              "Six-panel doors, the most familiar Georgian pattern, with equal rows of raised panels.",
              "Four-panel doors, a cleaner look for narrower openings.",
              "Fanlight and sidelight options that keep the classic proportions while letting in light.",
            ]}
          />
          <P>
            We offer a range of Georgian designs in custom colours and finishes, each matched to the style of your house. Compare them with our <Link href="/door-styles/victorian-doors/">Victorian style doors</Link> and <Link href="/door-styles/french-doors/">French entry doors</Link>.
          </P>
        </div>
      </Section>

      <Section>
        <div className={styles.narrow}>
          <Head title="Security and thermal efficiency" />
          <P>
            A Georgian door has to do more than look right. Multipoint locking and a reinforced frame protect the entrance, and an insulated core improves thermal efficiency. If you are comparing a bespoke door with a composite door, ask about core construction, locking and glazing, because these decide both security and heat retention. See our <Link href="/doors/high-security-doors/">high security doors</Link> and <Link href="/doors/bespoke-doors/">bespoke doors</Link>.
          </P>
        </div>
      </Section>

      <Section tone="cream">
        <div className={styles.narrow}>
          <Head title="How to choose a Georgian front door" />
          <Bullets
            items={[
              "Check any conservation or listed-building rules that apply to your street.",
              "Measure the opening and note whether you want a fanlight or sidelights.",
              "Choose the panel design that matches your house and its neighbours.",
              "Pick a finish and ironmongery that suit the period.",
              "Confirm the locking specification before you order.",
            ]}
          />
        </div>
      </Section>

      <Section>
        <div className={styles.narrow}>
          <Head title="Georgian style front doors for period properties" />
          <P>
            Georgian architecture relies on proportion, so doors fitting a period property should follow the height, width and panel rhythm of the original opening. We offer a wide range of designs, from a plain traditional door to one with a fanlight and side panels.
          </P>
          <P>
            Georgian front doors are traditionally timber. If you are choosing today, ask what the core is made of, whether a timber core or a steel-reinforced one, and how it affects security and heat retention.
          </P>
        </div>
      </Section>
    </>
  );
}
