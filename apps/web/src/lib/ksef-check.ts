/**
 * "Do I have to issue invoices in KSeF?" questionnaire: which questions to ask and what follows
 * from the answers. Locale-independent; copy lives in i18n under `ksefCheck`.
 *
 * State of law for invoices issued from 2027-01-01, when the reliefs of art. 145m (10 000 zł limit)
 * and art. 145n (cash-register invoices) are over. Sources, VAT Act (Dz.U. 2026 poz. 1263, as
 * amended by poz. 1270 and 1509 from 2027-01-01, which change no result here):
 * - art. 106ga ust. 1: invoices are issued in KSeF; ust. 2: closed list of exclusions;
 *   ust. 4: exclusions 1, 2 and 4 may still use KSeF voluntarily, 3 and 6 may not, 5 only
 *   for some intra-EU self-billing (regulation § 3)
 * - art. 106b ust. 1: invoices that are always due; ust. 2 and 3: exempt sales and consumers, only
 *   on request
 * - art. 106a pkt 2: services settled abroad. They are not "sprzedaż" (art. 2 pkt 22), so the
 *   art. 106b ust. 2 waiver for exempt sales does not cover them
 * Rarer exclusions (regulation Dz.U. 2025 poz. 1740, VAT RR, OSS/IOSS, self-billing) depend on the
 * document, not on the seller, so the page lists them next to the result instead of asking.
 */

/** Day the statute texts above were last checked. Shown on the page. */
export const KSEF_CHECK_LAW_AS_OF = "2026-12-15";

export const VAT_ACT_URL = "https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf";

export const SELLERS = [
  "soleTrader",
  "company",
  "unregistered",
  "landlord",
  "foreign",
  "farmer",
  "buyerOnly",
] as const;
export type Seller = (typeof SELLERS)[number];

/**
 * Fixed establishment in Poland, asked only of sellers without a seat here. The SME scheme comes
 * first because it decides the result whatever the establishment (art. 106ga ust. 2 pkt 6).
 */
export const ESTABLISHMENTS = ["smeScheme", "involved", "none", "unsure"] as const;
export type Establishment = (typeof ESTABLISHMENTS)[number];

export const BUYERS = ["polishBusiness", "foreignBusiness", "consumer"] as const;
export type Buyer = (typeof BUYERS)[number];

/** Is the seller's own sale VAT-exempt? */
export const EXEMPTIONS = ["no", "yes", "partly"] as const;
export type Exemption = (typeof EXEMPTIONS)[number];

export interface Answers {
  seller?: Seller;
  establishment?: Establishment;
  buyers: readonly Buyer[];
  exemption?: Exemption;
}

export type Question = "seller" | "establishment" | "buyers" | "exemption";

export type Verdict =
  | "yes"
  | "onRequest"
  | "consumersOnly"
  | "foreignSeller"
  | "smeScheme"
  | "unsure"
  | "farmer"
  | "buyerOnly";

/** What applies to one group of buyers. Also the i18n key of the row's explanation. */
export type BuyerRule =
  | "always"
  | "onRequest"
  /** Taxed sales always, exempt ones on request. */
  | "partlyOnRequest"
  /** Exempt sales to a foreign business: services settled abroad are invoiced without a request. */
  | "alwaysDespiteExemption"
  | "voluntary";

export type Note = "nip" | "limitEnds" | "cashRegister" | "foreignDelivery" | "penalties";

export interface ArticleRef {
  section: "blog" | "guides";
  /** Polish slug. Resolved to the reader's locale on the server. */
  plSlug: string;
}

export interface CheckResult {
  verdict: Verdict;
  rows: { buyer: Buyer; rule: BuyerRule }[];
  notes: Note[];
  /** Articles of the VAT Act, cited the same way in every locale. */
  legalBasis: string[];
  articles: ArticleRef[];
}

const blog = (plSlug: string): ArticleRef => ({ section: "blog", plSlug });
const guide = (plSlug: string): ArticleRef => ({ section: "guides", plSlug });

export const NOTE_ARTICLES: Partial<Record<Note, ArticleRef>> = {
  limitEnds: blog("koniec-limitu-10000-zl"),
  cashRegister: blog("faktura-z-kasy-fiskalnej-ksef-2027"),
  foreignDelivery: blog("faktura-zagraniczna-ksef"),
  penalties: blog("kary-ksef-2027-2028"),
};

const SELLER_ARTICLES: Partial<Record<Seller, ArticleRef>> = {
  soleTrader: blog("ksef-dla-jdg"),
  company: blog("zaw-fa-ksef"),
  unregistered: blog("dzialalnosc-nierejestrowana-ksef"),
  landlord: blog("najem-lokalu-ksef"),
};

const LOGIN = guide("logowanie-ksef");
const FIRST_INVOICE = guide("aplikacja-podatnika-ksef-pierwsza-faktura");
const ACCOUNTANT = guide("uprawnienia-ksef-ksiegowa");
const RECEIVING = guide("jak-odebrac-fakture-ksef");
const CONSUMER = blog("faktura-dla-osoby-prywatnej-ksef");
const EXEMPT = blog("zwolniony-z-vat-ksef");
const SME = blog("procedura-sme-zwolnienie-vat-ue");
const VAT_RR = blog("faktura-vat-rr-ksef");

/** Every article a result can link to, so the server can resolve them up front. */
export const CHECK_ARTICLES: readonly ArticleRef[] = [
  ...Object.values(NOTE_ARTICLES),
  ...Object.values(SELLER_ARTICLES),
  LOGIN,
  FIRST_INVOICE,
  ACCOUNTANT,
  RECEIVING,
  CONSUMER,
  EXEMPT,
  SME,
  VAT_RR,
];

/** Questions to show for the answers so far, in order. The last one may still be unanswered. */
export function visibleQuestions(answers: Answers): Question[] {
  const { seller, establishment, buyers } = answers;
  const questions: Question[] = ["seller"];

  if (!seller || seller === "farmer" || seller === "buyerOnly") {
    return questions;
  }
  if (seller === "foreign") {
    questions.push("establishment");
    if (establishment !== "involved") {
      return questions;
    }
  }
  questions.push("buyers");
  // Consumers are outside the duty whether or not the sale is exempt.
  if (buyers.some((buyer) => buyer !== "consumer")) {
    questions.push("exemption");
  }
  return questions;
}

function ruleFor(buyer: Buyer, seller: Seller, exemption: Exemption): BuyerRule {
  if (buyer === "consumer") {
    return "voluntary";
  }
  if (exemption === "no") {
    return "always";
  }
  // Rent is settled where the property is (art. 28e), so a foreign tenant changes nothing.
  if (buyer === "foreignBusiness" && seller !== "landlord") {
    return "alwaysDespiteExemption";
  }
  return exemption === "yes" ? "onRequest" : "partlyOnRequest";
}

function simpleResult(
  verdict: Verdict,
  legalBasis: string[],
  articles: ArticleRef[] = [],
): CheckResult {
  return { verdict, rows: [], notes: [], legalBasis, articles };
}

/** The result, or `null` while a visible question is unanswered. */
export function checkKsefDuty(answers: Answers): CheckResult | null {
  const { seller, establishment, exemption } = answers;

  if (!seller) {
    return null;
  }
  if (seller === "farmer") {
    return simpleResult("farmer", ["art. 116 ust. 1, 3b i 3i", "art. 117", "art. 118"], [VAT_RR]);
  }
  if (seller === "buyerOnly") {
    return simpleResult("buyerOnly", ["art. 106gb ust. 1"], [RECEIVING, LOGIN]);
  }
  if (seller === "foreign") {
    switch (establishment) {
      case undefined:
        return null;
      case "none":
        return simpleResult("foreignSeller", ["art. 106ga ust. 2 pkt 1 i 2", "art. 106ga ust. 4"]);
      case "smeScheme":
        return simpleResult(
          "smeScheme",
          ["art. 106ga ust. 2 pkt 6", "art. 106ga ust. 3 i 4"],
          [SME],
        );
      case "unsure":
        return simpleResult("unsure", ["art. 106ga ust. 2 pkt 1 i 2"]);
      case "involved":
        break;
    }
  }

  const buyers = BUYERS.filter((buyer) => answers.buyers.includes(buyer));
  if (buyers.length === 0) {
    return null;
  }

  const hasBusinessBuyer = buyers.some((buyer) => buyer !== "consumer");
  if (!hasBusinessBuyer) {
    return {
      verdict: "consumersOnly",
      rows: [],
      notes: [],
      legalBasis: ["art. 106ga ust. 2 pkt 4", "art. 106ga ust. 4"],
      articles: [
        ...(seller === "landlord" ? [blog("najem-lokalu-ksef")] : []),
        CONSUMER,
        RECEIVING,
      ],
    };
  }
  if (!exemption) {
    return null;
  }

  const rows = buyers.map((buyer) => ({ buyer, rule: ruleFor(buyer, seller, exemption) }));
  const rules = new Set(rows.map((row) => row.rule));
  const onlyOnRequest = rows.every(({ rule }) => rule === "onRequest" || rule === "voluntary");

  const notes: Note[] = [];
  if (seller === "unregistered" || seller === "landlord") {
    notes.push("nip");
  }
  notes.push("limitEnds");
  if ((seller === "soleTrader" || seller === "company") && buyers.includes("polishBusiness")) {
    notes.push("cashRegister");
  }
  if (buyers.includes("foreignBusiness")) {
    notes.push("foreignDelivery");
  }
  notes.push("penalties");

  const legalBasis = ["art. 106ga ust. 1"];
  if (rules.has("always") || rules.has("partlyOnRequest")) {
    legalBasis.push("art. 106b ust. 1");
  }
  if (rules.has("alwaysDespiteExemption")) {
    legalBasis.push("art. 106a pkt 2", "art. 106b ust. 1 pkt 1");
  }
  if (rules.has("onRequest") || rules.has("partlyOnRequest")) {
    legalBasis.push("art. 106b ust. 2 i 3");
  }
  if (rules.has("voluntary")) {
    legalBasis.push("art. 106ga ust. 2 pkt 4");
  }

  const sellerArticle = SELLER_ARTICLES[seller];
  return {
    verdict: onlyOnRequest ? "onRequest" : "yes",
    rows,
    notes,
    legalBasis,
    articles: [
      ...(sellerArticle ? [sellerArticle] : []),
      ...(exemption === "no" ? [] : [EXEMPT]),
      LOGIN,
      FIRST_INVOICE,
      ...(seller === "soleTrader" || seller === "company" ? [ACCOUNTANT] : []),
    ],
  };
}

const PARAMS = { seller: "who", establishment: "pl", buyers: "to", exemption: "exempt" } as const;

function oneOf<T extends string>(allowed: readonly T[], value: string | null): T | undefined {
  return allowed.find((item) => item === value);
}

/** Query string that reopens the same result. Only answers to visible questions are included. */
export function answersToQuery(answers: Answers): string {
  const visible = visibleQuestions(answers);
  const params = new URLSearchParams();
  for (const question of visible) {
    const value =
      question === "buyers"
        ? BUYERS.filter((buyer) => answers.buyers.includes(buyer)).join(".")
        : answers[question];
    if (value) {
      params.set(PARAMS[question], value);
    }
  }
  return params.toString();
}

/** Inverse of `answersToQuery`. Unknown values are ignored. */
export function answersFromQuery(query: string): Answers {
  const params = new URLSearchParams(query);
  const buyers = (params.get(PARAMS.buyers) ?? "").split(".");
  return {
    seller: oneOf(SELLERS, params.get(PARAMS.seller)),
    establishment: oneOf(ESTABLISHMENTS, params.get(PARAMS.establishment)),
    buyers: BUYERS.filter((buyer) => buyers.includes(buyer)),
    exemption: oneOf(EXEMPTIONS, params.get(PARAMS.exemption)),
  };
}
