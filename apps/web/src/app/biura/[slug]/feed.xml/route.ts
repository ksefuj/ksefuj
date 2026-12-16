import { notFound } from "next/navigation";
import { getOffice, listOffices } from "@/lib/authors";
import { buildFeedPath, listFeedPosts } from "@/lib/columns";
import { buildRssFeed } from "@/lib/rss";

export const dynamic = "force-static";
export const dynamicParams = false;

interface Props {
  params: Promise<{ slug: string }>;
}

/** Offices with at least one visible article. */
export async function generateStaticParams() {
  const offices = await listOffices();
  const withPosts = await Promise.all(
    offices.map(async (office) =>
      (await listFeedPosts("office", office.slug)).length > 0 ? office : null,
    ),
  );
  return withPosts.flatMap((office) => (office ? [{ slug: office.slug }] : []));
}

export async function GET(_request: Request, { params }: Props) {
  const { slug } = await params;
  const office = await getOffice(slug);
  const posts = office ? await listFeedPosts("office", slug) : [];
  if (!office || posts.length === 0) {
    notFound();
  }
  const name = office.column?.name.pl ?? office.name;
  const xml = buildRssFeed(posts, {
    title: `${name} — ksefuj.to`,
    description: office.column?.tagline.pl ?? office.description.pl,
    link: `https://ksefuj.to/biura/${slug}`,
    selfUrl: `https://ksefuj.to${buildFeedPath("office", slug)}`,
  });
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
