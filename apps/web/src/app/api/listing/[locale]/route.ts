import { routing } from "@/i18n/routing";
import { getBlogIndexEntries } from "@/lib/blog-index";
import { buildListingRows } from "@/lib/listing-row-data";

// Static: built once per locale. The blog index only loads this when a visitor applies a topic
// or language filter, so the listing pages themselves carry just one page of rows.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return Response.json(await buildListingRows(locale, await getBlogIndexEntries(locale)));
}
