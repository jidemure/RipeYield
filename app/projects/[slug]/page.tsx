import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import {
  BUSINESS,
  DEMO_PROJECTS,
  getProjectBySlug,
  getServiceBySlug,
} from '@/lib/ripeyield-data';
import { QuoteTriggerButton } from '@/components/QuoteTriggerButton';
import { SiteShell } from '@/components/SiteShell';
import { JsonLd } from '@/components/JsonLd';
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  clampMetaDescription,
  getSiteUrl,
} from '@/lib/seo';

export function generateStaticParams() {
  return DEMO_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: 'Project Not Found' };
  }
  const canonicalPath = `/projects/${project.slug}`;
  const title = `${project.title} (Demo)`;
  const description = clampMetaDescription(`${project.summary} View layout details and request custom pricing.`);
  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: 'website',
      url: canonicalPath,
      siteName: BUSINESS.name,
      title: `${title} | ${BUSINESS.name}`,
      description,
      images: [
        {
          url: project.image,
          alt: `${project.title} (${project.badge})`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${BUSINESS.name}`,
      description,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const relatedService = getServiceBySlug(project.serviceId);
  const projectUrl = absoluteUrl(`/projects/${project.slug}`);
  const businessId = `${getSiteUrl()}/#business`;

  const creativeWorkSchema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: `${project.title} (${project.badge})`,
    description: project.summary,
    url: projectUrl,
    image: absoluteUrl(project.image),
    genre: project.category,
    about: project.tradeExample,
    creator: { '@id': businessId },
    publisher: { '@id': businessId },
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/#projects' },
    { name: project.title, path: `/projects/${project.slug}` },
  ]);

  return (
    <SiteShell>
      <JsonLd data={creativeWorkSchema} />
      <JsonLd data={breadcrumbSchema} />
      <section className="px-[20px] pb-[64px] min-[810px]:px-[32px] min-[1200px]:px-[70px]">
        <div className="mx-auto max-w-[1140px]">
          <Link
            href="/#projects"
            className="mb-8 inline-flex items-center gap-2 text-[14px] font-medium text-[var(--text-muted)] hover:text-[var(--color-primary)] no-underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to demo projects</span>
          </Link>

          <div className="ry-tray">
            <div className="ry-tile p-[28px] sm:p-[42px]">
              <p className="mb-2 inline-flex items-center gap-2 rounded-[8px] bg-[var(--color-primary-soft)] px-3 py-1 text-[13px] font-semibold text-[var(--color-primary)]">
                {project.badge}
              </p>

              <h1 className="mt-3 font-display text-[34px] sm:text-[46px] font-medium leading-[1.06] tracking-[-0.04em] text-[var(--text-primary)]">
                {project.title}
              </h1>

              <p className="mt-2 text-[15px] font-medium text-[var(--text-muted)]">
                {project.tradeExample}
              </p>

              <p className="mt-4 max-w-[66ch] text-[17px] leading-[1.6] text-[var(--text-secondary)]">
                {project.summary}
              </p>

              <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)]">
                <Image
                  src={project.image}
                  alt={`${project.title} (${project.badge})`}
                  fill
                  sizes="(max-width: 1200px) 100vw, 1050px"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <p className="mt-3 text-[13px] text-[var(--text-muted)]">
                Sample concept preview created by {BUSINESS.name} to illustrate layout and flow. No
                client results or performance claims are represented.
              </p>

              <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[var(--border-hairline)] pt-8 md:grid-cols-12">
                <div className="md:col-span-5">
                  <h2 className="font-display text-[22px] font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                    Goal of this concept
                  </h2>
                  <p className="mt-2 text-[15px] leading-[1.62] text-[var(--text-secondary)]">
                    {project.goal}
                  </p>
                </div>

                <div className="md:col-span-7">
                  <h2 className="font-display text-[22px] font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                    What it includes
                  </h2>
                  <ul className="mt-3 space-y-2.5">
                    {project.whatItIncludes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                          <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                        </span>
                        <span className="text-[15px] leading-[1.55] text-[var(--text-primary)]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-7">
                {relatedService ? (
                  <Link
                    href={`/services/${relatedService.slug}`}
                    className="inline-flex items-center gap-2 text-[15px] font-medium text-[var(--color-primary)] hover:underline no-underline"
                  >
                    <span>Explore {relatedService.name}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <span />
                )}

                <QuoteTriggerButton
                  serviceId={project.serviceId}
                  label="Get custom pricing"
                  variant="primary"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
