/**
 * Headless WordPress content source for the Brasssmilee blog.
 * The CMS lives at https://cms.brasssmilee.it.com/ (fresh WordPress install).
 * Its REST API is public (no auth needed for reads). Writes need a login
 * the build does not have — this file only ever reads.
 */

export const WP_API_URL =
  process.env.NEXT_PUBLIC_WP_API_URL ??
  "https://cms.brasssmilee.it.com/wp-json/wp/v2";

/** The default "Hello world!" post is not real content — never list or render it. */
export const HELLO_WORLD_SLUG = "hello-world";

export type WpFeaturedImage = {
  url: string;
  alt: string;
};

export type WpPostListItem = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  authorName?: string;
  categories: string[];
  featuredImage?: WpFeaturedImage;
};

export type WpPost = WpPostListItem & {
  content: string;
  modified: string;
};

/** Strip tags and decode the common HTML entities WordPress emits. */
export function plainText(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&rsquo;|&#8217;/g, "'")
    .replace(/&ldquo;|&rdquo;|&#8220;|&#8221;/g, '"')
    .replace(/&hellip;|&#8230;/g, "…")
    .replace(/\s+/g, " ")
    .trim();
}

function featuredImageOf(item: Record<string, unknown>): WpFeaturedImage | undefined {
  const embedded = item._embedded as
    | { "wp:featuredmedia"?: { source_url?: string; alt_text?: string }[] }
    | undefined;
  const media = embedded?.["wp:featuredmedia"]?.[0];
  if (!media?.source_url) return undefined;
  return { url: media.source_url, alt: media.alt_text ?? "" };
}

function authorOf(item: Record<string, unknown>): string | undefined {
  const embedded = item._embedded as
    | { author?: { name?: string }[] }
    | undefined;
  return embedded?.author?.[0]?.name;
}

/** Category names from the embedded terms (the default is "Uncategorized"). */
function categoriesOf(item: Record<string, unknown>): string[] {
  const embedded = item._embedded as
    | { "wp:term"?: { taxonomy?: string; name?: string }[][] }
    | undefined;
  const terms = (embedded?.["wp:term"] ?? []).flat();
  return terms
    .filter((t) => t.taxonomy === "category" && t.name)
    .map((t) => t.name as string);
}

function toListItem(item: Record<string, unknown>): WpPostListItem {
  const title = item.title as { rendered?: string };
  const excerpt = item.excerpt as { rendered?: string };
  return {
    id: item.id as number,
    slug: item.slug as string,
    title: plainText(title?.rendered ?? ""),
    excerpt: plainText(excerpt?.rendered ?? ""),
    date: item.date as string,
    authorName: authorOf(item),
    categories: categoriesOf(item),
    featuredImage: featuredImageOf(item),
  };
}

async function wpFetch(path: string): Promise<unknown> {
  // Static export: content is fetched once at build time. `force-cache`
  // keeps the page static; ISR (`revalidate`) is not supported by
  // `output: 'export'`. Rebuild to pick up new posts.
  // The CMS sits behind Hostinger's CDN, which sometimes answers with an
  // error or an empty list even though the posts exist — retry instead of
  // trusting the first answer, so a build never silently drops posts.
  let lastErr: unknown = null;
  for (let i = 1; i <= 4; i++) {
    try {
      // Cache-buster: the CDN sometimes serves a stale, short post list
      // (10 instead of 11) from cache. A unique query forces a fresh read.
      const sep = path.includes("?") ? "&" : "?";
      const res = await fetch(`${WP_API_URL}${path}${sep}_=${Date.now()}`, { cache: "force-cache" });
      if (!res.ok) throw new Error(`WordPress API ${res.status} for ${path}`);
      return await res.json();
    } catch (err) {
      lastErr = err;
      if (i < 4) await new Promise((r) => setTimeout(r, 2000));
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error(String(lastErr));
}

/** Published posts, newest first, default sample post filtered out. */
export async function getWpPosts(): Promise<WpPostListItem[]> {
  try {
    const data = (await wpFetch(
      "/posts?per_page=100&_embed&orderby=date&order=desc",
    )) as Record<string, unknown>[];
    return data
      .filter((item) => item.slug !== HELLO_WORLD_SLUG)
      .map(toListItem);
  } catch {
    // CMS unreachable or misconfigured — the blog shows its empty state
    // instead of failing the whole page.
    return [];
  }
}

/** Slugs of all published posts, for generateStaticParams(). */
export async function getWpPostSlugs(): Promise<string[]> {
  try {
    const posts = await getWpPosts();
    return posts.map((p) => p.slug);
  } catch {
    return [];
  }
}

/** One published post by slug, or null (including for the sample post). */
export async function getWpPostBySlug(slug: string): Promise<WpPost | null> {
  if (slug === HELLO_WORLD_SLUG) return null;
  try {
    const data = (await wpFetch(
      `/posts?slug=${encodeURIComponent(slug)}&_embed`,
    )) as Record<string, unknown>[];
    const item = data[0];
    if (!item || item.slug !== slug) return null;
    const content = item.content as { rendered?: string };
    return {
      ...toListItem(item),
      content: content?.rendered ?? "",
      modified: item.modified as string,
    };
  } catch {
    return null;
  }
}
