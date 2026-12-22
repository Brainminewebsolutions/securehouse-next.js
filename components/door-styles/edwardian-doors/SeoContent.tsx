import Link from "next/link";
import { Head, P, Section } from "@/components/seo-content/SeoBlocks";
import styles from "@/components/seo-content/SeoBlocks.module.css";

export default function SeoContent() {
  return (
    <>
      <Section>
        <div className={styles.narrow}>
          <Head title="Choosing an Edwardian front door" />
          <P>
            An Edwardian front door is usually wider than a Victorian one, with classic panelled lower sections and generous glazing above. Side panels and a top light are common.
          </P>
          <P>
            Look for high quality materials, multipoint locking and security glazing, so the period look does not come at the cost of protection. Compare the style with our <Link href="/door-styles/victorian-doors/">Victorian doors</Link> and <Link href="/door-styles/georgian-doors/">Georgian doors</Link>, or see our <Link href="/doors/bespoke-doors/">bespoke doors</Link>.
          </P>
        </div>
      </Section>
    </>
  );
}
