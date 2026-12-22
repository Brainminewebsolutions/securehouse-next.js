import Link from "next/link";
import { Head, P, Section } from "@/components/seo-content/SeoBlocks";
import styles from "@/components/seo-content/SeoBlocks.module.css";

export default function SeoContent() {
  return (
    <>
      <Section tone="cream">
        <div className={styles.narrow}>
          <Head title="Why homeowners choose our French entry doors" />
          <P>
            Homeowners choose our <strong>French entry doors</strong> for their light, their security and the way they are made to fit the opening.
          </P>
          <P>
            For other styles, see our <Link href="/door-styles/georgian-doors/">Georgian doors</Link> and <Link href="/door-styles/victorian-doors/">Victorian doors</Link>. You can also explore <Link href="/doors/high-security-doors/">high security doors</Link> and <Link href="/doors/bespoke-doors/">bespoke doors</Link>.
          </P>
        </div>
      </Section>

      <Section>
        <div className={styles.narrow}>
          <Head title="Exterior French doors and patio French doors" />
          <P>
            Exterior French doors open the back of the house to the garden and bring in natural light. As patio French doors they need a secure central meeting point, multipoint locking and security glazing, with side panels if the opening is wide.
          </P>
          <P>
            For energy efficiency, look for insulated frames, sealed double glazing and tight weather seals. Colours can be chosen from the RAL range, including anthracite grey.
          </P>
        </div>
      </Section>

      <Section tone="cream">
        <div className={styles.narrow}>
          <Head title="French doors compared with other patio doors" />
          <P>
            uPVC French doors are a common budget choice. Sliding patio doors and bifold doors suit wider openings. When comparing what is cost effective over time, weigh the lock specification, frame strength and glazing alongside the price.
          </P>
        </div>
      </Section>
    </>
  );
}
