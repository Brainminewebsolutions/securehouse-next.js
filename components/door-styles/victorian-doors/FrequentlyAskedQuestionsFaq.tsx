import { FaqAccordion } from "@/components/seo-content/SeoBlocks";
import { VICTORIAN_FAQS } from "@/lib/seo-faqs";

// The same list feeds the FAQPage JSON-LD in lib/page-schemas.ts.
export default function FrequentlyAskedQuestionsFaq() {
  return <FaqAccordion id="victorian-faq" faqs={VICTORIAN_FAQS} centered />;
}
