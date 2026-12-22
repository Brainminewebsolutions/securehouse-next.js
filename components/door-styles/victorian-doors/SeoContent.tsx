import Link from "next/link";
import { Bullets, Head, P, Section } from "@/components/seo-content/SeoBlocks";
import styles from "@/components/seo-content/SeoBlocks.module.css";

export default function SeoContent() {
  return (
    <>
      <Section>
        <div className={styles.narrow}>
          <Head title="Victorian external doors for period homes" />
          <P>
            <strong>Victorian external doors</strong> are known for tall proportions, raised panels and glazed top sections. The look is traditional Victorian, and it suits terraces, semi-detached houses and larger townhouses alike. Choosing the right door starts with the glass, the panel layout and the colour.
          </P>
        </div>
      </Section>

      <Section tone="cream">
        <div className={styles.narrow}>
          <Head title="Decorative glass options" />
          <Bullets
            items={[
              "Stained and leaded glass in classic Victorian patterns.",
              "Etched glass for privacy with a decorative finish.",
              "Clear panels with a leaded overlay for a lighter look.",
            ]}
          />
        </div>
      </Section>

      <Section>
        <div className={styles.narrow}>
          <Head title="Front door Victorian homes can rely on" />
          <P>
            A <strong>front door Victorian</strong> house owners choose today should look authentic and also protect the home. Multipoint locking mechanisms, a reinforced frame and security glazing keep the traditional appearance while meeting modern security expectations.
          </P>
        </div>
      </Section>

      <Section tone="cream">
        <div className={styles.narrow}>
          <Head title="Energy efficiency" />
          <P>
            Older doors lose heat through gaps and thin timber. A well-made Victorian style door has an insulated core and tight seals. This improves energy efficiency and keeps the hallway warmer. If you are comparing it with a composite door, ask about core construction, glazing and locking, not just the finish.
          </P>
          <P>
            You may also like our <Link href="/door-styles/georgian-doors/">Georgian doors</Link> and <Link href="/door-styles/french-doors/">French entry doors</Link>. See our <Link href="/doors/high-security-doors/">high security doors</Link> and <Link href="/doors/bespoke-doors/">bespoke front door designs</Link>.
          </P>
        </div>
      </Section>

      <Section>
        <div className={styles.narrow}>
          <Head title="Side panels and Victorian internal doors" />
          <P>
            Side panels and a fanlight widen a narrow entrance and bring daylight into the hallway while keeping the Victorian proportions. Choose toughened or laminated glass where the panels sit close to the lock.
          </P>
          <P>
            If you want the hallway to match, ask about Victorian internal doors with the same panel layout and ironmongery as the front door.
          </P>
        </div>
      </Section>
    </>
  );
}
