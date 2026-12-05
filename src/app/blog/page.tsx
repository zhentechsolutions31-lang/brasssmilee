import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getWpPosts } from "@/lib/wordpress";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Brasssmilee Blog | Teeth Whitening & Smile Care Tips",
  description:
    "Read the Brasssmilee blog for practical teeth whitening tips, brushing guides and honest smile care advice written in plain, everyday language — start today.",
  alternates: { canonical: canonical("/blog/") },
  openGraph: {
    title: "Brasssmilee Blog | Teeth Whitening & Smile Care Tips",
    description:
      "Read the Brasssmilee blog for practical teeth whitening tips, brushing guides and honest smile care advice written in plain, everyday language — start today.",
    url: canonical("/blog/"),
    type: "website",
  },
};

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogIndex() {
  const posts = await getWpPosts();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
        Blog
      </p>
      <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-slate-900">
        Brasssmilee Blog
      </h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-slate-700">
        Practical teeth whitening tips, brushing guides and honest smile care
        advice — written in plain, everyday language.
      </p>

      {posts.length === 0 && (
        <div className="mt-8 max-w-3xl rounded-2xl border border-teal-100 bg-teal-50 p-6">
          <p className="font-semibold text-teal-800">
            No posts published yet.
          </p>
          <p className="mt-2 leading-relaxed text-slate-700">
            The first guides are on their way. Meanwhile, read the{" "}
            <Link href="/" className="font-medium text-teal-700 underline hover:text-teal-800">
              home guide to brighter, healthier teeth
            </Link>{" "}
            or try the free{" "}
            <Link href="/smile-tools/" className="font-medium text-teal-700 underline hover:text-teal-800">
              smile tools
            </Link>
            .
          </p>
        </div>
      )}

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <Link href={`/blog/${post.slug}/`} className="block">
              {post.featuredImage ? (
                <Image
                  src={post.featuredImage.url}
                  alt={post.featuredImage.alt || post.title}
                  width={800}
                  height={450}
                  className="aspect-[16/9] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[16/9] w-full items-center justify-center bg-gradient-to-br from-teal-500 to-sky-600">
                  <span className="px-4 text-center text-lg font-bold text-white">
                    Brasssmilee
                  </span>
                </div>
              )}
            </Link>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                {post.categories
                  .filter((c) => c !== "Uncategorized")
                  .slice(0, 2)
                  .map((c) => (
                    <span
                      key={c}
                      className="rounded-full bg-teal-100 px-2.5 py-1 font-semibold text-teal-800"
                    >
                      {c}
                    </span>
                  ))}
                <span className="text-slate-500">{formatDate(post.date)}</span>
              </div>
              <h2 className="mt-3 text-lg font-bold leading-snug text-slate-900">
                <Link
                  href={`/blog/${post.slug}/`}
                  className="hover:text-teal-700 hover:underline"
                >
                  {post.title}
                </Link>
              </h2>
              {post.excerpt && (
                <p className="mt-2 line-clamp-3 leading-relaxed text-slate-700">
                  {post.excerpt}
                </p>
              )}
              <div className="mt-auto pt-4">
                <Link
                  href={`/blog/${post.slug}/`}
                  className="font-medium text-teal-700 hover:underline"
                >
                  Read more →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
