import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS, BUSINESS } from '@/lib/ripeyield-data';
import { SiteShell } from '@/components/SiteShell';
import { JsonLd } from '@/components/JsonLd';
import { absoluteUrl, buildBreadcrumbSchema, getSiteUrl } from '@/lib/seo';

const BLOG_TITLE = 'Guides for Home Service Owners';
const BLOG_DESCRIPTION =
  'Plain-English guides on mobile websites, landing pages, missed-call follow-up, and simple automation for US home service businesses. Read the latest.';

export const metadata: Metadata = {
  title: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    type: 'website',
    url: '/blog',
    siteName: BUSINESS.name,
    title: `${BLOG_TITLE} | ${BUSINESS.name}`,
    description: BLOG_DESCRIPTION,
    images: [
      {
        url: '/images/blog-missed-calls.jpg',
        alt: 'Ripeyield blog guides for US home service business owners',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BLOG_TITLE} | ${BUSINESS.name}`,
    description: BLOG_DESCRIPTION,
    images: ['/images/blog-missed-calls.jpg'],
  },
};

export default function BlogListingPage() {
  const siteUrl = getSiteUrl();
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${BUSINESS.name} Blog`,
    description: BLOG_DESCRIPTION,
    url: absoluteUrl('/blog'),
    publisher: { '@id': `${siteUrl}/#business` },
    blogPost: BLOG_POSTS.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      url: absoluteUrl(`/blog/${post.slug}`),
      image: absoluteUrl(post.image),
      articleSection: post.category,
      author: { '@id': `${siteUrl}/#person` },
    })),
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
  ]);

  return (
    <SiteShell>
      <JsonLd data={blogSchema} />
      <JsonLd data={breadcrumbSchema} />
      <section className="px-[20px] pb-[64px] min-[810px]:px-[32px] min-[1200px]:px-[70px]">
        <div className="mx-auto max-w-[1300px]">
          <div className="mb-10 max-w-[700px]">
            <p className="mb-2 text-[13px] font-medium text-[var(--color-primary)]">Blog</p>
            <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[54px] font-medium leading-[1.05] tracking-[-0.04em] text-[var(--text-primary)]">
              Practical guides for home service owners
            </h1>
            <p className="mt-3 text-[17px] leading-[1.6] text-[var(--text-secondary)]">
              Short reads on getting more calls, turning clicks into booked jobs, and cutting down
              evening admin.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="ry-tile ry-tile-hover group flex flex-col overflow-hidden no-underline"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--bg-surface-muted)]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 767px) 100vw, 50vw"
                    referrerPolicy="no-referrer"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-6 p-[26px] sm:p-[32px]">
                  <div>
                    <div className="flex items-center gap-3 text-[13px] font-medium text-[var(--text-muted)]">
                      <span className="text-[var(--color-primary)]">{post.category}</span>
                      <span>·</span>
                      <span>{post.date}</span>
                      <span>·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="mt-3 font-display text-[23px] sm:text-[26px] font-medium leading-[1.18] tracking-[-0.025em] text-[var(--text-primary)] group-hover:text-[var(--color-primary)] transition-colors">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-[15px] leading-[1.6] text-[var(--text-secondary)]">
                      {post.excerpt}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--text-primary)]">
                    <span>Read guide</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
