import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Eyebrow, PageHero } from "@/components/ui";
import { Prose } from "@/components/prose";
import { ShareBar } from "@/components/share-bar";
import { StickyDonateCTA } from "@/components/sticky-donate-cta";
import {
  articleLd,
  breadcrumbLd,
  canonical,
  faqLd,
  JsonLd,
  pageMeta,
} from "@/lib/seo";
import { getPost, posts } from "@/content/blog/posts";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/blog/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) return { title: "Not found" };

  const meta = pageMeta({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}`,
  });

  return {
    ...meta,
    keywords: post.keywords,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      authors: ["Shivam Sood"],
      tags: post.keywords,
    },
  };
}

export default async function BlogPostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = [
    ...posts.filter((p) => p.slug !== slug && p.category === post.category),
    ...posts.filter((p) => p.category !== post.category),
  ].slice(0, 2);

  const fmt = (iso: string) =>
    new Date(iso).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  const isUpdated = post.dateModified !== post.datePublished;
  const dateLabel = isUpdated
    ? `Updated ${fmt(post.dateModified)}`
    : fmt(post.datePublished);

  return (
    <>
      <PageHero
        eyebrow={`${post.category} · ${dateLabel} · ${post.readingTime}`}
        title={post.title}
        lead={post.excerpt}
        size="article"
      />

      <section className="border-b border-line bg-white">
        <Container className="py-20 lg:py-24">
          <article className="max-w-3xl lg:ml-[16.666%]">
            {post.has80gNote ? (
              <p className="mb-10 max-w-2xl border-t-4 border-wall pt-4 text-lg leading-relaxed">
                <strong className="font-semibold">Tax update, December 2026:</strong> for
                donations made from 1 April 2026, Section 80G is now Section 133 of the
                Income-tax Act, 2025. You can claim the deduction only under the old tax
                regime, and the donor certificate is now Form 114.{" "}
                <Link
                  href="/blog/section-133-replaces-80g-donation-tax-deduction-2026"
                  className="font-semibold text-pump underline decoration-wall decoration-2 underline-offset-4"
                >
                  Read what changed
                </Link>
              </p>
            ) : null}

            {post.keyTakeaways?.length ? (
              <aside className="mb-14 max-w-2xl bg-wall-pale p-7 lg:p-9">
                <p className="eyebrow text-pump">Key takeaways</p>
                <ul className="mt-5 space-y-3 text-base leading-relaxed text-ink">
                  {post.keyTakeaways.map((k) => (
                    <li key={k} className="flex gap-3">
                      <span
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-wall"
                        aria-hidden
                      />
                      <span>{k}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            ) : null}

            <Prose>{post.body}</Prose>

            <ShareBar title={post.title} path={`/blog/${slug}`} />

            {post.faqs?.length ? (
              <section
                aria-labelledby="post-faqs"
                className="mt-16 border-t border-line pt-12"
              >
                <p className="eyebrow text-pump">Frequently asked</p>
                <h2
                  id="post-faqs"
                  className="display mt-3 text-2xl text-ink sm:text-3xl"
                >
                  Common questions
                </h2>
                <div className="mt-8 divide-y divide-line border-y border-line">
                  {post.faqs.map((f) => (
                    <details key={f.q} className="group py-5">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-base font-medium text-ink marker:content-['']">
                        {f.q}
                        <span
                          className="mt-1.5 shrink-0 text-pump transition-transform duration-200 group-open:rotate-45"
                          aria-hidden
                        >
                          <svg
                            viewBox="0 0 16 16"
                            className="h-4 w-4"
                            fill="none"
                          >
                            <path
                              d="M8 3v10M3 8h10"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                            />
                          </svg>
                        </span>
                      </summary>
                      <p className="mt-4 leading-relaxed text-ink-soft">{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}
          </article>
        </Container>
      </section>

      {related.length ? (
        <section className="border-b border-line">
          <Container className="py-16 lg:py-20">
            <Eyebrow>More on the blog</Eyebrow>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="group block border-t-2 border-ink pt-6"
                >
                  <p className="eyebrow text-pump">{r.category}</p>
                  <h3 className="display mt-3 text-xl text-ink transition-colors group-hover:text-pump">
                    {r.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-ink-soft">
                    {r.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <JsonLd
        data={{
          ...articleLd({
            title: post.title,
            description: post.description,
            path: `/blog/${slug}`,
            datePublished: post.datePublished,
            dateModified: post.dateModified,
          }),
          "@type": "BlogPosting",
          "@id": `${canonical(`/blog/${slug}`)}#article`,
          keywords: post.keywords.join(", "),
          articleSection: post.category,
          wordCount: undefined,
          isPartOf: { "@id": `${canonical("/blog")}#blog` },
        }}
      />
      {post.faqs?.length ? <JsonLd data={faqLd(post.faqs)} /> : null}
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${slug}` },
        ])}
      />

      <StickyDonateCTA />
    </>
  );
}
