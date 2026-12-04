import { FaqAccordion } from "@/components/seo-content/SeoBlocks";
import { SECURITY_SHUTTERS_FAQS } from "@/lib/seo-faqs";

// The same list feeds the FAQPage JSON-LD in lib/page-schemas.ts.
export default function FrequentlyAskedQuestionsFaq() {
  return <FaqAccordion id="shutters-faq" faqs={SECURITY_SHUTTERS_FAQS} centered />;
}
