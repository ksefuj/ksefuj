import { ScopedMessages } from "@/components/scoped-messages";
import { HomeSection } from "./home-section";
import { TerminyTeaser } from "./terminy-teaser";

/** Compact homepage card promoting the business calendar (/terminy). */
export function TerminyTeaserSection({ locale }: { locale: string }) {
  return (
    <HomeSection id="terminy-teaser" className="py-8 md:py-10">
      <ScopedMessages locale={locale} namespaces={["landing.terminyTeaser", "content.terminy"]}>
        <TerminyTeaser />
      </ScopedMessages>
    </HomeSection>
  );
}
