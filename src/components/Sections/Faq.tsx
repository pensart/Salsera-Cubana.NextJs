import { FaPlus } from "react-icons/fa6";
import LayoutOuterGrid from "@/components/Foundations/Layout/LayoutOuterGrid";
import JsonLd from "@/components/Foundations/Seo/JsonLd";
import { SectionIntro } from "@/components/Elements/SectionIntro/SectionIntro";
import { faqJsonLd, type FaqItem } from "@/lib/faq";

/** Questions that open on a click, with the same intro as the other sections. Nothing shows without questions. */
export const Faq = ({ items }: { items: FaqItem[] }) => {
  if (items.length === 0) return null;

  return (
    <section className="my-section">
      <JsonLd data={faqJsonLd(items)} />
      <LayoutOuterGrid className="rte mb-10 lg:mb-14">
        <div className="col-start-2">
          <SectionIntro
            layout="split"
            title="Veelgestelde vragen"
            highlight="Goed om te weten"
            copy={
              <p>
                Staat je vraag er niet tussen? Neem gerust contact op met Tamara: ze helpt je graag
                verder.
              </p>
            }
          />
        </div>
      </LayoutOuterGrid>
      <LayoutOuterGrid>
        <div className="col-start-2 space-y-2">
          {items.map(({ question, answer }) => (
            <details key={question} className="group bg-black">
              <summary className="flex items-center justify-between gap-6 cursor-pointer list-none p-5 md:px-6 font-title text-lg md:text-xl text-white hover:text-primary-text transition-colors [&::-webkit-details-marker]:hidden">
                {question}
                <FaPlus className="shrink-0 text-sm text-primary-text transition-transform group-open:rotate-45" />
              </summary>
              <p className="px-5 md:px-6 pb-6 -mt-1 max-w-prose leading-relaxed text-foreground whitespace-pre-line">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </LayoutOuterGrid>
    </section>
  );
};

export default Faq;
