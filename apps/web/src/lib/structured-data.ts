import type { Frontmatter } from "@/lib/content";

const BASE_URL = "https://ksefuj.to";

const PUBLISHER = {
  "@type": "Organization",
  name: "ksefuj.to",
  url: BASE_URL,
} as const;

function absoluteUrl(urlOrPath: string): string {
  return urlOrPath.startsWith("http") ? urlOrPath : `${BASE_URL}${urlOrPath}`;
}

/**
 * Generate WebSite JSON-LD structured data for the homepage (Polish has no URL prefix).
 */
export function buildWebSiteSchema(description: string, locale: string): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: PUBLISHER.name,
    url: locale === "pl" ? BASE_URL : `${BASE_URL}/${locale}`,
    description,
    inLanguage: locale,
  };
}

/** Credited human author of a post: what the BlogPosting `author` Person is built from. */
export interface ArticleAuthor {
  name: string;
  /** Site-relative path of the ksefuj author page. */
  path: string;
  jobTitle: string;
  /** The author's office, when they have one. */
  office?: { name: string; url: string };
}

function buildPerson(author: ArticleAuthor): Record<string, unknown> {
  return {
    "@type": "Person",
    name: author.name,
    url: absoluteUrl(author.path),
    jobTitle: author.jobTitle,
    ...(author.office
      ? { worksFor: { "@type": "Organization", name: author.office.name, url: author.office.url } }
      : {}),
  };
}

/**
 * Generate BlogPosting JSON-LD structured data for blog posts. Posts with a credited author get
 * a Person as `author`; all others keep the site as author.
 */
export function buildArticleSchema(
  frontmatter: Frontmatter,
  urlPath: string,
  locale: string,
  author?: ArticleAuthor | null,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: frontmatter.title,
    description: frontmatter.description,
    datePublished: frontmatter.date,
    dateModified: frontmatter.updated ?? frontmatter.date,
    url: `${BASE_URL}${urlPath}`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${BASE_URL}${urlPath}` },
    image: frontmatter.seo?.ogImage
      ? absoluteUrl(frontmatter.seo.ogImage)
      : `${BASE_URL}${urlPath}/opengraph-image`,
    inLanguage: locale,
    author: author ? buildPerson(author) : PUBLISHER,
    publisher: PUBLISHER,
    ...(frontmatter.tags ? { keywords: frontmatter.tags.join(", ") } : {}),
  };
}

/**
 * Generate WebApplication JSON-LD structured data for tool pages.
 */
export function buildWebApplicationSchema(
  name: string,
  description: string,
  urlPath: string,
  locale: string,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url: `${BASE_URL}${urlPath}`,
    inLanguage: locale,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "PLN",
    },
    author: PUBLISHER,
    publisher: PUBLISHER,
  };
}

/**
 * Generate Article JSON-LD structured data for guides.
 * (HowTo needs explicit step markup that our free-form MDX guides don't expose.)
 */
export function buildGuideSchema(
  frontmatter: Frontmatter,
  urlPath: string,
  locale: string,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: frontmatter.title,
    description: frontmatter.description,
    datePublished: frontmatter.date,
    dateModified: frontmatter.updated ?? frontmatter.date,
    url: `${BASE_URL}${urlPath}`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${BASE_URL}${urlPath}` },
    image: frontmatter.seo?.ogImage
      ? absoluteUrl(frontmatter.seo.ogImage)
      : `${BASE_URL}${urlPath}/opengraph-image`,
    inLanguage: locale,
    author: PUBLISHER,
    publisher: PUBLISHER,
  };
}

/**
 * Generate BreadcrumbList JSON-LD. Items are ordered root to leaf; paths are site-relative.
 */
export function buildBreadcrumbSchema(
  items: { name: string; path: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${BASE_URL}${item.path}`,
    })),
  };
}

/**
 * ProfilePage JSON-LD for an author page, with the author as the main entity.
 */
export function buildProfilePageSchema(input: {
  urlPath: string;
  locale: string;
  name: string;
  jobTitle: string;
  description: string;
  image?: string;
  sameAs: string[];
  languages: string[];
  knowsAbout: string[];
  office?: { name: string; url: string };
}): Record<string, unknown> {
  const url = absoluteUrl(input.urlPath);
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url,
    inLanguage: input.locale,
    mainEntity: {
      "@type": "Person",
      name: input.name,
      url,
      jobTitle: input.jobTitle,
      description: input.description,
      ...(input.image ? { image: absoluteUrl(input.image) } : {}),
      ...(input.sameAs.length > 0 ? { sameAs: input.sameAs } : {}),
      ...(input.languages.length > 0 ? { knowsLanguage: input.languages } : {}),
      ...(input.knowsAbout.length > 0 ? { knowsAbout: input.knowsAbout } : {}),
      ...(input.office
        ? {
            worksFor: { "@type": "Organization", name: input.office.name, url: input.office.url },
          }
        : {}),
    },
  };
}

/**
 * AccountingService JSON-LD for an office page. `url` is the office's own site; the ksefuj page
 * is the page the entity is described on.
 */
export function buildAccountingServiceSchema(input: {
  urlPath: string;
  locale: string;
  name: string;
  description: string;
  city: string;
  website: string;
  email?: string;
  phone?: string;
  logo?: string;
  services: string[];
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    name: input.name,
    description: input.description,
    url: input.website,
    mainEntityOfPage: absoluteUrl(input.urlPath),
    inLanguage: input.locale,
    address: { "@type": "PostalAddress", addressLocality: input.city, addressCountry: "PL" },
    ...(input.email ? { email: input.email } : {}),
    ...(input.phone ? { telephone: input.phone } : {}),
    ...(input.logo ? { logo: absoluteUrl(input.logo) } : {}),
    ...(input.services.length > 0 ? { knowsAbout: input.services } : {}),
  };
}
