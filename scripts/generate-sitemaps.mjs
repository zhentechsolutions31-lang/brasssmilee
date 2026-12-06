/**
 * Build-time sitemap generator for the static export.
 *
 * Runs before `next build` (wired into the `build` script) and writes:
 *   public/sitemap_index.xml  -> page-sitemap.xml + post-sitemap.xml
 *   public/page-sitemap.xml   -> the 6 indexed pages + /blog/
 *   public/post-sitemap.xml   -> every published WordPress post, /blog/<slug>/
 *
 * Next.js copies public/ into out/ during the build, so the sitemaps land
 * in the Hostinger upload folder automatically. If the CMS is unreachable
 * or has no posts yet, the post sitemap is still written as valid,
 * empty XML — never a missing file.
 */

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SITE_URL = "https://brasssmilee.it.com";
const WP_API_URL =
  process.env.NEXT_PUBLIC_WP_API_URL ??
  "https://cms.brasssmilee.it.com/wp-json/wp/v2";
const HELLO_WORLD_SLUG = "hello-world";

// The 6 indexed routes, kept verbatim (trailing slashes), plus the blog hub.
const PAGE_ROUTES = [
  "/",
  "/about-us/",
  "/disclaimer/",
  "/contact-us/",
  "/privacy-policy/",
  "/smile-tools/",
  "/blog/",
];

const outDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
mkdirSync(outDir, { recursive: true });

function esc(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

async function fetchJsonWithRetry(url, attempts = 5) {
  // The CMS sits behind Hostinger's CDN, which sometimes answers a build
  // fetch with an error or an empty list even though the posts exist
  // (seen: 10, then 0, then 11 posts for the same query within minutes).
  // Retry instead of trusting the first answer; a cache-buster keeps the
  // CDN from serving a stale empty response.
  const busted = `${url}${url.includes("?") ? "&" : "?"}_=${Date.now()}`;
  let lastErr = null;
  for (let i = 1; i <= attempts; i++) {
    try {
      const res = await fetch(busted, { signal: AbortSignal.timeout(20000) });
      if (!res.ok) throw new Error(`WordPress API ${res.status}`);
      const data = await res.json();
      if (Array.isArray(data) && data.length === 0 && i < attempts) {
        console.warn(`sitemaps: empty page ${i}/${attempts}, retrying…`);
        await new Promise((r) => setTimeout(r, 3000));
        continue;
      }
      return { data, res };
    } catch (err) {
      lastErr = err;
      console.warn(`sitemaps: fetch attempt ${i}/${attempts} failed (${err.message}), retrying…`);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error(String(lastErr));
}

async function fetchAllPosts() {
  const posts = [];
  let page = 1;
  try {
    for (;;) {
      const { data, res } = await fetchJsonWithRetry(
        `${WP_API_URL}/posts?per_page=100&page=${page}&orderby=date&order=desc&status=publish`,
      );
      if (!Array.isArray(data) || data.length === 0) break;
      posts.push(...data);
      const totalPages = Number(res.headers.get("X-WP-TotalPages") ?? "1");
      if (page >= totalPages) break;
      page += 1;
    }
  } catch (err) {
    console.warn(`sitemaps: WordPress unreachable (${err.message}), using ${posts.length} posts`);
  }
  return posts.filter((p) => p.slug !== HELLO_WORLD_SLUG);
}

function urlsetXml(urls) {
  const body = urls
    .map(
      (u) => `  <url>
    <loc>${esc(u.loc)}</loc>
${u.lastmod ? `    <lastmod>${esc(u.lastmod)}</lastmod>\n` : ""}    <changefreq>${u.changefreq ?? "monthly"}</changefreq>
  </url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}

const posts = await fetchAllPosts();

const pageSitemap = urlsetXml(
  PAGE_ROUTES.map((r) => ({ loc: `${SITE_URL}${r}`, changefreq: "monthly" })),
);
writeFileSync(join(outDir, "page-sitemap.xml"), pageSitemap);

const postSitemap = urlsetXml(
  posts.map((p) => ({
    loc: `${SITE_URL}/blog/${p.slug}/`,
    lastmod: p.modified ? p.modified.slice(0, 10) : undefined,
    changefreq: "weekly",
  })),
);
writeFileSync(join(outDir, "post-sitemap.xml"), postSitemap);

const index = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_URL}/page-sitemap.xml</loc>
  </sitemap>
  <sitemap>
    <loc>${SITE_URL}/post-sitemap.xml</loc>
  </sitemap>
</sitemapindex>
`;
writeFileSync(join(outDir, "sitemap_index.xml"), index);

console.log(
  `sitemaps: wrote page-sitemap.xml (${PAGE_ROUTES.length} URLs), ` +
    `post-sitemap.xml (${posts.length} posts), sitemap_index.xml`,
);
