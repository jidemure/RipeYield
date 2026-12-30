import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import { BLOG_POSTS, BUSINESS, getBlogPostBySlug } from '@/lib/ripeyield-data';
import { QuoteTriggerButton } from '@/components/QuoteTriggerButton';
import { SiteShell } from '@/components/SiteShell';
import { JsonLd } from '@/components/JsonLd';
import {
  BLOG_SEO_TITLES,
  absoluteUrl,
  buildBreadcrumbSchema,
  clampMetaDescription,
  getSiteUrl,
} from '@/lib/seo';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return { title: 'Post Not Found' };
  }
  const canonicalPath = `/blog/${post.slug}`;
  const seoTitle = BLOG_SEO_TITLES[post.slug] ?? post.title;
  const description = clampMetaDescription(post.excerpt);

  return {
    title: seoTitle,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: 'article',
      url: canonicalPath,
      siteName: BUSINESS.name,
      title: `${seoTitle} | ${BUSINESS.name}`,
      description,
      section: post.category,
      authors: [BUSINESS.owner],
      images: [
        {
          url: post.image,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${seoTitle} | ${BUSINESS.name}`,
      description,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const postUrl = absoluteUrl(`/blog/${post.slug}`);
  const wordCount = [...post.body, ...post.takeaways]
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: absoluteUrl(post.image),
    articleSection: post.category,
    wordCount,
    inLanguage: 'en-US',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': postUrl,
    },
    author: { '@id': `${siteUrl}/#person` },
    publisher: { '@id': `${siteUrl}/#business` },
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: BLOG_SEO_TITLES[post.slug] ?? post.title, path: `/blog/${post.slug}` },
  ]);

  return (
    <SiteShell>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      <article className="px-[20px] pb-[64px] min-[810px]:px-[32px] min-[1200px]:px-[70px]">
        <div className="mx-auto max-w-[820px]">
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-2 text-[14px] font-medium text-[var(--text-muted)] hover:text-[var(--color-primary)] no-underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to blog</span>
          </Link>

          <div className="ry-tile overflow-hidden">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--bg-surface-muted)]">
              <Image
                src={post.image}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 860px) 100vw, 820px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>

            <div className="p-[28px] sm:p-[44px]">
              <div className="flex flex-wrap items-center gap-3 text-[13px] font-medium text-[var(--text-muted)]">
                <span className="text-[var(--color-primary)]">{post.category}</span>
                <span>·</span>
                <span>{post.date}</span>
                <span>·</span>
                <span>{post.readTime}</span>
              </div>

              <h1 className="mt-3 font-display text-[32px] sm:text-[42px] font-medium leading-[1.1] tracking-[-0.035em] text-[var(--text-primary)]">
                {post.title}
              </h1>

              <p className="mt-4 text-[18px] leading-[1.58] text-[var(--text-secondary)]">
                {post.excerpt}
              </p>

              <div className="mt-8 space-y-5 border-t border-[var(--border-hairline)] pt-7">
                {post.body.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-[16px] leading-[1.72] text-[var(--text-primary)]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-8 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-[22px] sm:p-[26px]">
                <h2 className="font-display text-[19px] font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                  Key takeaways
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {post.takeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                        <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                      <span className="text-[15px] leading-[1.55] text-[var(--text-primary)]">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-7">
                <p className="text-[15px] text-[var(--text-secondary)]">
                  Want help setting this up for your crew?
                </p>
                <QuoteTriggerButton label="Get custom pricing" variant="primary" />
              </div>
            </div>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
