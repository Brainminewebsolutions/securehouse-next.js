import { FaqAccordion } from "@/components/seo-content/SeoBlocks";
import { FRENCH_FAQS } from "@/lib/seo-faqs";

// The same list feeds the FAQPage JSON-LD in lib/page-schemas.ts.
export default function FrequentlyAskedQuestionsFaq() {
  return <FaqAccordion id="french-faq" faqs={FRENCH_FAQS} centered />;
}
