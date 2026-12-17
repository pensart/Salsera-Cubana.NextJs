import { cacheLife, cacheTag } from "next/cache";
import { SANITY_CACHE_TAG, sanityClient } from "@/lib/sanity";

export type FaqItem = { question: string; answer: string };

/** The Studio pins this document to the id "faq" (see structure.ts in the Studio). */
const FAQ_QUERY = `*[_id == "faq"][0].items[defined(question) && defined(answer)]{ question, answer }`;

export async function getFaq(): Promise<FaqItem[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_CACHE_TAG);

  return (await sanityClient.fetch<FaqItem[] | null>(FAQ_QUERY)) ?? [];
}

/** The questions as structured data for search engines. */
export const faqJsonLd = (items: FaqItem[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});
