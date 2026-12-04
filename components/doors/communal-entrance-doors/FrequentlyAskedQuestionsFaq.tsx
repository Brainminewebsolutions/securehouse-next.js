import { FaqAccordion } from "@/components/seo-content/SeoBlocks";
import { COMMUNAL_FAQS } from "@/lib/seo-faqs";

// The same list feeds the FAQPage JSON-LD in lib/page-schemas.ts.
export default function FrequentlyAskedQuestionsFaq() {
  return <FaqAccordion id="communal-faq" faqs={COMMUNAL_FAQS} centered />;
}
