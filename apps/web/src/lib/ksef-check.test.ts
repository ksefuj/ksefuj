import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  type Answers,
  answersFromQuery,
  answersToQuery,
  type Buyer,
  BUYERS,
  CHECK_ARTICLES,
  checkKsefDuty,
  ESTABLISHMENTS,
  EXEMPTIONS,
  NOTE_ARTICLES,
  SELLERS,
  visibleQuestions,
} from "./ksef-check";

const rulesOf = (answers: Answers) =>
  Object.fromEntries((checkKsefDuty(answers)?.rows ?? []).map((row) => [row.buyer, row.rule]));

/** Every combination of answers, including ones the form hides. */
function allAnswers(): Answers[] {
  const buyerSets: Buyer[][] = [[]];
  for (const buyer of BUYERS) {
    buyerSets.push(...buyerSets.map((set) => [...set, buyer]));
  }
  return [undefined, ...SELLERS].flatMap((seller) =>
    [undefined, ...ESTABLISHMENTS].flatMap((establishment) =>
      buyerSets.flatMap((buyers) =>
        [undefined, ...EXEMPTIONS].map((exemption) => ({
          seller,
          establishment,
          buyers,
          exemption,
        })),
      ),
    ),
  );
}

describe("visibleQuestions", () => {
  it("asks one question at a time", () => {
    expect(visibleQuestions({ buyers: [] })).toEqual(["seller"]);
    expect(visibleQuestions({ seller: "soleTrader", buyers: [] })).toEqual(["seller", "buyers"]);
    expect(visibleQuestions({ seller: "soleTrader", buyers: ["polishBusiness"] })).toEqual([
      "seller",
      "buyers",
      "exemption",
    ]);
  });

  it("skips the exemption question when only consumers buy", () => {
    expect(visibleQuestions({ seller: "company", buyers: ["consumer"] })).not.toContain(
      "exemption",
    );
  });

  it("asks only foreign sellers about an establishment", () => {
    expect(visibleQuestions({ seller: "foreign", buyers: [] })).toEqual([
      "seller",
      "establishment",
    ]);
    expect(visibleQuestions({ seller: "foreign", establishment: "involved", buyers: [] })).toEqual([
      "seller",
      "establishment",
      "buyers",
    ]);
  });
});

describe("checkKsefDuty", () => {
  it("has a result exactly when every visible question is answered", () => {
    for (const answers of allAnswers()) {
      const complete = visibleQuestions(answers).every((question) =>
        question === "buyers" ? answers.buyers.length > 0 : answers[question] !== undefined,
      );
      expect(checkKsefDuty(answers) !== null, JSON.stringify(answers)).toBe(complete);
    }
  });

  it("requires KSeF from VAT payers selling to businesses (art. 106ga ust. 1)", () => {
    const result = checkKsefDuty({
      seller: "soleTrader",
      buyers: ["polishBusiness", "consumer"],
      exemption: "no",
    });
    expect(result?.verdict).toBe("yes");
    expect(result?.rows).toEqual([
      { buyer: "polishBusiness", rule: "always" },
      { buyer: "consumer", rule: "voluntary" },
    ]);
    expect(result?.notes).toEqual(["limitEnds", "cashRegister", "penalties"]);
  });

  it("waits for a request when the sale is exempt (art. 106b ust. 2 and 3)", () => {
    const answers: Answers = {
      seller: "soleTrader",
      buyers: ["polishBusiness", "consumer"],
      exemption: "yes",
    };
    expect(checkKsefDuty(answers)?.verdict).toBe("onRequest");
    expect(rulesOf(answers)).toEqual({ polishBusiness: "onRequest", consumer: "voluntary" });
  });

  it("does not wait for a request from a foreign business (art. 106a pkt 2)", () => {
    const answers: Answers = {
      seller: "soleTrader",
      buyers: ["polishBusiness", "foreignBusiness"],
      exemption: "yes",
    };
    expect(checkKsefDuty(answers)?.verdict).toBe("yes");
    expect(rulesOf(answers)).toEqual({
      polishBusiness: "onRequest",
      foreignBusiness: "alwaysDespiteExemption",
    });
    expect(rulesOf({ ...answers, exemption: "partly" })).toEqual({
      polishBusiness: "partlyOnRequest",
      foreignBusiness: "alwaysDespiteExemption",
    });
  });

  it("treats a foreign tenant like a Polish one (art. 28e)", () => {
    const answers: Answers = {
      seller: "landlord",
      buyers: ["foreignBusiness"],
      exemption: "yes",
    };
    expect(checkKsefDuty(answers)?.verdict).toBe("onRequest");
    expect(checkKsefDuty(answers)?.notes).toContain("nip");
  });

  it("splits taxed and exempt sales", () => {
    const answers: Answers = { seller: "company", buyers: ["polishBusiness"], exemption: "partly" };
    expect(checkKsefDuty(answers)?.verdict).toBe("yes");
    expect(rulesOf(answers)).toEqual({ polishBusiness: "partlyOnRequest" });
  });

  it("leaves consumer invoices voluntary (art. 106ga ust. 2 pkt 4)", () => {
    for (const seller of ["soleTrader", "company", "unregistered", "landlord"] as const) {
      expect(checkKsefDuty({ seller, buyers: ["consumer"] })?.verdict).toBe("consumersOnly");
    }
  });

  it("resolves sellers without a seat in Poland by their establishment", () => {
    const verdictFor = (establishment: Answers["establishment"]) =>
      checkKsefDuty({
        seller: "foreign",
        establishment,
        buyers: ["polishBusiness"],
        exemption: "no",
      })?.verdict;
    expect(verdictFor("involved")).toBe("yes");
    expect(verdictFor("none")).toBe("foreignSeller");
    expect(verdictFor("smeScheme")).toBe("smeScheme");
    expect(verdictFor("unsure")).toBe("unsure");
  });

  it("ignores answers left over from a hidden question", () => {
    expect(
      checkKsefDuty({ seller: "farmer", buyers: ["polishBusiness"], exemption: "no" })?.verdict,
    ).toBe("farmer");
  });
});

describe("articles", () => {
  it("links only to existing Polish articles that the page resolves", () => {
    const known = new Set(CHECK_ARTICLES.map((article) => article.plSlug));
    for (const answers of allAnswers()) {
      const result = checkKsefDuty(answers);
      const linked = [
        ...(result?.articles ?? []),
        ...(result?.notes ?? []).flatMap((note) => NOTE_ARTICLES[note] ?? []),
      ];
      expect(new Set(linked.map((article) => article.plSlug)).size).toBe(linked.length);
      for (const article of linked) {
        expect(known).toContain(article.plSlug);
      }
    }
    for (const { section, plSlug } of CHECK_ARTICLES) {
      const path = fileURLToPath(
        new URL(`../../content/pl/${section}/${plSlug}.mdx`, import.meta.url),
      );
      expect(existsSync(path), path).toBe(true);
    }
  });
});

describe("shareable link", () => {
  it("reopens the same result", () => {
    for (const answers of allAnswers()) {
      expect(checkKsefDuty(answersFromQuery(answersToQuery(answers)))).toEqual(
        checkKsefDuty(answers),
      );
    }
  });

  it("ignores unknown values", () => {
    expect(answersFromQuery("?who=alien&to=polishBusiness.martians&exempt=maybe")).toEqual({
      seller: undefined,
      establishment: undefined,
      buyers: ["polishBusiness"],
      exemption: undefined,
    });
  });
});
