import { FaqAccordion } from "@/components/seo-content/SeoBlocks";
import { GEORGIAN_FAQS } from "@/lib/seo-faqs";

// The same list feeds the FAQPage JSON-LD in lib/page-schemas.ts.
export default function FrequentlyAskedQuestionsFaq() {
  return <FaqAccordion id="georgian-faq" faqs={GEORGIAN_FAQS} centered />;
}
