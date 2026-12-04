import { FaqAccordion } from "@/components/seo-content/SeoBlocks";
import { HIGH_SECURITY_FAQS } from "@/lib/seo-faqs";

// The same list feeds the FAQPage JSON-LD in lib/page-schemas.ts.
export default function FrequentlyAskedQuestionsFaq() {
  return <FaqAccordion id="high-security-faq" faqs={HIGH_SECURITY_FAQS} centered />;
}
