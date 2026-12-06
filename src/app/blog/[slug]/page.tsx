import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  getWpPostBySlug,
  getWpPostSlugs,
  getWpPosts,
  plainText,
} from "@/lib/wordpress";
import JsonLd from "@/components/JsonLd";
import { canonical, SITE_NAME } from "@/lib/site";

// Static export: every published post gets a pre-rendered HTML file.
// When the CMS has no posts yet, return a placeholder param so the build
// can validate the route — the placeholder renders the not-found page
// (see the docs' "Empty generateStaticParams" guidance).
export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getWpPostSlugs();
  if (slugs.length === 0) return [{ slug: "__placeholder__" }];
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getWpPostBySlug(slug);
  if (!post) return { title: `Post not found | ${SITE_NAME}` };
  const description =
    post.excerpt.length > 0
      ? post.excerpt.slice(0, 157)
      : "Read this Brasssmilee guide to brighter, healthier teeth.";
  return {
    title: post.title,
    description,
    alternates: { canonical: canonical(`/blog/${post.slug}/`) },
    openGraph: {
      title: post.title,
      description,
      url: canonical(`/blog/${post.slug}/`),
      type: "article",
      images: post.featuredImage
        ? [{ url: post.featuredImage.url, alt: post.featuredImage.alt || post.title }]
        : undefined,
    },
  };
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // Build-time placeholder when the CMS has no posts — renders 404.
  if (slug === "__placeholder__") notFound();
  const post = await getWpPostBySlug(slug);
  if (!post) notFound();

  // Reading time: ~200 words per minute, minimum 1 minute.
  const readingMinutes = Math.max(
    1,
    Math.round(
      plainText(post.content).split(/\s+/).filter(Boolean).length / 200,
    ),
  );

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: plainText(post.excerpt ?? ""),
    datePublished: post.date,
    dateModified: post.modified,
    author: post.authorName
      ? { "@type": "Person", name: post.authorName }
      : undefined,
    mainEntityOfPage: canonical(`/blog/${post.slug}/`),
  };

  const related = (await getWpPosts())
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);
  const categories = post.categories.filter((c) => c !== "Uncategorized");

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <JsonLd data={articleJsonLd} />

      <p className="mb-4">
        <Link
          href="/blog/"
          className="text-sm font-medium text-teal-700 hover:underline"
        >
          ← Back to all guides
        </Link>
      </p>

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-teal-700 hover:underline">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link href="/blog/" className="hover:text-teal-700 hover:underline">
          Blog
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-700">{post.title}</span>
      </nav>

      <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-slate-900">
        {post.title}
      </h1>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-slate-500">
        {categories.map((c) => (
          <span
            key={c}
            className="rounded-full bg-teal-100 px-2.5 py-1 text-xs font-semibold text-teal-800"
          >
            {c}
          </span>
        ))}
        <span>{formatDate(post.date)}</span>
        {post.authorName ? <span>· By {post.authorName}</span> : null}
        <span>· {readingMinutes} min read</span>
      </div>

      {/* Hero featured image */}
      {post.featuredImage ? (
        <Image
          src={post.featuredImage.url}
          alt={post.featuredImage.alt || post.title}
          width={1200}
          height={675}
          priority
          className="mt-6 w-full rounded-2xl object-cover"
        />
      ) : (
        <div className="mt-6 flex aspect-[16/9] w-full items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-sky-600">
          <span className="px-4 text-center text-2xl font-bold text-white">
            Brasssmilee
          </span>
        </div>
      )}

      {post.excerpt && (
        <p className="mt-5 text-lg leading-relaxed text-slate-600">
          {plainText(post.excerpt)}
        </p>
      )}
      <div
        className="mt-8 space-y-4 leading-relaxed text-slate-700 [&_a]:text-teal-700 [&_a]:underline [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-slate-900 [&_img]:rounded-xl [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-6"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
      <div className="mt-12 rounded-2xl bg-teal-50 p-6">
        <h2 className="text-xl font-bold text-slate-900">Keep your smile bright</h2>
        <p className="mt-2 leading-relaxed text-slate-700">
          Try the free smile tools — a tooth-shade guide and a two-minute
          brushing timer — or read the home guide to brighter, healthier teeth.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/smile-tools/"
            className="rounded-full bg-teal-600 px-5 py-2.5 font-semibold text-white hover:bg-teal-700"
          >
            Open Smile Tools
          </Link>
          <Link
            href="/"
            className="rounded-full border border-teal-600 px-5 py-2.5 font-semibold text-teal-700 hover:bg-teal-50"
          >
            Read the home guide
          </Link>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-bold text-slate-900">
            More from the blog
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {related.map((r) => (
              <article
                key={r.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <Link href={`/blog/${r.slug}/`} className="block">
                  {r.featuredImage ? (
                    <Image
                      src={r.featuredImage.url}
                      alt={r.featuredImage.alt || r.title}
                      width={600}
                      height={338}
                      className="aspect-[16/9] w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[16/9] w-full items-center justify-center bg-gradient-to-br from-teal-500 to-sky-600">
                      <span className="px-3 text-center text-sm font-bold text-white">
                        Brasssmilee
                      </span>
                    </div>
                  )}
                </Link>
                <div className="p-4">
                  <p className="text-xs text-slate-500">{formatDate(r.date)}</p>
                  <h3 className="mt-1 font-bold leading-snug text-slate-900">
                    <Link
                      href={`/blog/${r.slug}/`}
                      className="hover:text-teal-700 hover:underline"
                    >
                      {r.title}
                    </Link>
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
