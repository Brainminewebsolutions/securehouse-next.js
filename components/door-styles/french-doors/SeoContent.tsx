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
    </>
  );
}
