import Link from "next/link";
import { DirectAnswer } from "@/components/seo-content/SeoBlocks";

export default function Intro() {
  return (
    <DirectAnswer>
      A <strong>security front door</strong> is the first thing a burglar tests. Ours are built to resist force, and each
      one is made to measure. You get strong locks, a reinforced frame and a design that suits your home. We make
      them for houses, flats and commercial buildings, in period or modern styles. Choose a{" "}
      <Link href="/security-levels/">security level</Link> from LS1 to RC4 with ballistic upgrades.
    </DirectAnswer>
  );
}
