import { buildWebSiteSchema } from "@/lib/structured-data";

export interface FaqItem {
  question: string;
  answer: string;
}

interface StructuredDataProps {
  description: string;
  locale: string;
  faqItems: FaqItem[];
}

export function StructuredData({ description, locale, faqItems }: StructuredDataProps) {
  const webSite = buildWebSiteSchema(description, locale);

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webSite).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqPage).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
