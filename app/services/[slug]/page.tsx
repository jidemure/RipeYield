import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, Clock, X } from 'lucide-react';
import {
  BUSINESS,
  DEMO_PROJECTS,
  SERVICES_DATA,
  WEB_APP_SOLUTIONS,
  getServiceBySlug,
} from '@/lib/ripeyield-data';
import { QuoteTriggerButton } from '@/components/QuoteTriggerButton';
import { SiteShell } from '@/components/SiteShell';
import { JsonLd } from '@/components/JsonLd';
import {
  SERVICE_SEO_META,
  absoluteUrl,
  buildBreadcrumbSchema,
  getSiteUrl,
  parseUsdAmount,
} from '@/lib/seo';

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: 'Service Not Found' };
  }
  const seo = SERVICE_SEO_META[service.id];
  const canonicalPath = `/services/${service.slug}`;
  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: 'website',
      url: canonicalPath,
      siteName: BUSINESS.name,
      title: `${seo.title} | ${BUSINESS.name}`,
      description: seo.description,
      images: [
        {
          url: '/images/venture.jpg',
          alt: `${service.name} by ${BUSINESS.name}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${seo.title} | ${BUSINESS.name}`,
      description: seo.description,
      images: ['/images/venture.jpg'],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const relatedProjects = DEMO_PROJECTS.filter((p) => p.serviceId === service.id);
  const isWebApp = service.id === 'web-app-development';
  const serviceUrl = absoluteUrl(`/services/${service.slug}`);
  const businessId = `${getSiteUrl()}/#business`;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    serviceType: service.name,
    description: service.description,
    url: serviceUrl,
    provider: { '@id': businessId },
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
    audience: {
      '@type': 'BusinessAudience',
      name: 'US Home Service Businesses',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${service.name} Packages`,
      itemListElement: service.tiers.map((tier) => ({
        '@type': 'Offer',
        name: `${service.name}: ${tier.tier}`,
        description: tier.summary,
        price: parseUsdAmount(tier.priceLabel),
        priceCurrency: BUSINESS.currency,
        url: `${serviceUrl}#packages`,
        availability: 'https://schema.org/InStock',
      })),
    },
    ...(isWebApp
      ? {
          isRelatedTo: {
            '@type': 'ItemList',
            name: 'Home Service Web App Solutions',
            itemListElement: WEB_APP_SOLUTIONS.map((sol, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: sol.title,
              description: sol.benefit,
            })),
          },
        }
      : {}),
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: service.name, path: `/services/${service.slug}` },
  ]);

  return (
    <SiteShell>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />
      <section className="px-[20px] pb-[64px] min-[810px]:px-[32px] min-[1200px]:px-[70px]">
        <div className="mx-auto max-w-[1300px]">
          <Link
            href="/#services"
            className="mb-8 inline-flex items-center gap-2 text-[14px] font-medium text-[var(--text-muted)] hover:text-[var(--color-primary)] no-underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to services</span>
          </Link>

          {/* Hero */}
          <div className="ry-tray mb-[28px]">
            <div className="ry-tile p-[28px] sm:p-[42px]">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-[740px]">
                  <p className="mb-2 text-[13px] font-medium text-[var(--color-primary)]">
                    Service {service.number} · Starting at {service.startingPrice} USD
                  </p>
                  <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[56px] font-medium leading-[1.04] tracking-[-0.04em] text-[var(--text-primary)]">
                    {service.name}
                  </h1>
                  <p className="mt-4 max-w-[60ch] text-[17px] leading-[1.6] text-[var(--text-secondary)]">
                    {service.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <QuoteTriggerButton
                    serviceId={service.id}
                    label="Get custom pricing"
                    variant="primary"
                  />
                  <Link
                    href="#packages"
                    className="inline-flex h-[46px] items-center rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-[20px] text-[15px] font-medium text-[var(--text-primary)] no-underline hover:bg-[var(--bg-surface-muted)]"
                  >
                    See packages
                  </Link>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[var(--border-hairline)] pt-6 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <p className="text-[13px] font-medium text-[var(--text-muted)]">Typical timeline</p>
                  <p className="mt-1 inline-flex items-center gap-2 text-[16px] font-medium text-[var(--text-primary)]">
                    <Clock className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                    <span>{service.typicalTimeline}</span>
                  </p>
                </div>
                <div className="sm:col-span-1 lg:col-span-2">
                  <p className="text-[13px] font-medium text-[var(--text-muted)]">Best fit for</p>
                  <p className="mt-1 text-[16px] leading-[1.55] text-[var(--text-primary)]">
                    {service.whoItIsFor}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* All 9 Web App Solutions */}
          {isWebApp ? (
            <div className="mb-[56px]">
              <div className="mb-6 max-w-[680px]">
                <p className="mb-1.5 text-[13px] font-medium text-[var(--color-primary)]">
                  9 practical solutions
                </p>
                <h2 className="font-display text-[30px] sm:text-[38px] font-medium leading-[1.08] tracking-[-0.035em] text-[var(--text-primary)]">
                  What we can build inside your web app
                </h2>
                <p className="mt-2 text-[16px] leading-[1.6] text-[var(--text-secondary)]">
                  Start with one solution that wins jobs or saves hours right away, then expand as
                  your crew grows.
                </p>
              </div>

              <div className="ry-tray grid grid-cols-1 gap-[10px] md:grid-cols-2 lg:grid-cols-3">
                {WEB_APP_SOLUTIONS.map((solution, idx) => (
                  <div
                    key={solution.id}
                    className="ry-tile flex flex-col justify-between gap-3 p-[24px]"
                  >
                    <div>
                      <p className="mb-2 text-[12px] font-medium text-[var(--color-primary)]">
                        0{idx + 1}
                      </p>
                      <h3 className="font-display text-[20px] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--text-primary)]">
                        {solution.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-[1.58] text-[var(--text-secondary)]">
                        {solution.benefit}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* Deliverables */}
          <div className="mb-[56px]">
            <h2 className="mb-5 font-display text-[28px] sm:text-[34px] font-medium tracking-[-0.03em] text-[var(--text-primary)]">
              What is included
            </h2>
            <div className="ry-tray grid grid-cols-1 gap-[10px] md:grid-cols-2">
              {service.deliverables.map((item) => (
                <div key={item} className="ry-tile flex items-start gap-3 p-[22px]">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden="true" />
                  </span>
                  <p className="text-[15px] leading-[1.55] text-[var(--text-primary)]">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing tiers */}
          <div id="packages" className="mb-[56px] scroll-mt-[120px]">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-1.5 text-[13px] font-medium text-[var(--color-primary)]">
                  Fixed-price packages (USD)
                </p>
                <h2 className="font-display text-[30px] sm:text-[38px] font-medium leading-[1.08] tracking-[-0.035em] text-[var(--text-primary)]">
                  {service.name} pricing
                </h2>
              </div>
              <p className="text-[14px] text-[var(--text-muted)]">
                Each plan includes everything in the one before.
              </p>
            </div>

            <div className="ry-tray grid grid-cols-1 gap-[10px] lg:grid-cols-3">
              {service.tiers.map((tier) => {
                const isDark = Boolean(tier.highlighted);
                return (
                  <article
                    key={tier.tier}
                    className={
                      isDark
                        ? 'ry-tile-dark flex flex-col justify-between gap-6 p-[28px] sm:p-[32px]'
                        : 'ry-tile flex flex-col justify-between gap-6 p-[28px] sm:p-[32px]'
                    }
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <h3
                          className={
                            isDark
                              ? 'font-display text-[24px] font-medium tracking-[-0.025em] text-[#F1F3EE]'
                              : 'font-display text-[24px] font-medium tracking-[-0.025em] text-[var(--text-primary)]'
                          }
                        >
                          {tier.tier}
                        </h3>
                        {isDark ? (
                          <span className="text-[13px] font-semibold text-[#F2A93B]">
                            most picked
                          </span>
                        ) : null}
                      </div>

                      <div className="mt-4 flex items-baseline gap-2">
                        <span
                          className={
                            isDark
                              ? 'font-display text-[42px] font-medium leading-none tracking-[-0.04em] text-[#F1F3EE]'
                              : 'font-display text-[42px] font-medium leading-none tracking-[-0.04em] text-[var(--text-primary)]'
                          }
                        >
                          {tier.priceLabel}
                        </span>
                        <span
                          className={
                            isDark
                              ? 'text-[14px] text-[#A8B3AB]'
                              : 'text-[14px] text-[var(--text-muted)]'
                          }
                        >
                          USD
                        </span>
                      </div>

                      <p
                        className={
                          isDark
                            ? 'mt-2 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#A8B3AB]'
                            : 'mt-2 inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--text-muted)]'
                        }
                      >
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Delivery: {tier.delivery}</span>
                      </p>

                      <p
                        className={
                          isDark
                            ? 'mt-4 text-[15px] leading-[1.58] text-[#D7E0DA]'
                            : 'mt-4 text-[15px] leading-[1.58] text-[var(--text-secondary)]'
                        }
                      >
                        {tier.summary}
                      </p>

                      <div
                        className={
                          isDark
                            ? 'mt-6 border-t border-white/12 pt-5'
                            : 'mt-6 border-t border-[var(--border-hairline)] pt-5'
                        }
                      >
                        <ul className="space-y-2.5">
                          {service.comparisonFeatures.map((feat) => {
                            const key = tier.tier.toLowerCase() as 'starter' | 'growth' | 'pro';
                            const included = feat[key];
                            return (
                              <li key={feat.label} className="flex items-start gap-2.5">
                                {included ? (
                                  <Check
                                    className={
                                      isDark
                                        ? 'mt-0.5 h-4 w-4 shrink-0 text-[#5FBF8A]'
                                        : 'mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]'
                                    }
                                    strokeWidth={2.4}
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <X
                                    className={
                                      isDark
                                        ? 'mt-0.5 h-4 w-4 shrink-0 text-red-400'
                                        : 'mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400'
                                    }
                                    strokeWidth={2.2}
                                    aria-hidden="true"
                                  />
                                )}
                                <span
                                  className={
                                    included
                                      ? isDark
                                        ? 'text-[14.5px] leading-[1.45] text-[#F1F3EE]'
                                        : 'text-[14.5px] leading-[1.45] text-[var(--text-primary)]'
                                      : isDark
                                      ? 'text-[14.5px] leading-[1.45] text-[#8D9A91]'
                                      : 'text-[14.5px] leading-[1.45] text-[var(--text-muted)]'
                                  }
                                >
                                  <span className="sr-only">
                                    {included ? 'Included: ' : 'Not included: '}
                                  </span>
                                  {feat.label}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>

                    <QuoteTriggerButton
                      serviceId={service.id}
                      label="Get custom pricing"
                      variant={isDark ? 'accent' : 'primary'}
                      fullWidth
                    />
                  </article>
                );
              })}
            </div>

            <p className="mt-5 text-center text-[14px] leading-[1.6] text-[var(--text-muted)]">
              {BUSINESS.paymentTerms}
            </p>
          </div>

          {/* Related demo projects */}
          {relatedProjects.length > 0 ? (
            <div>
              <h2 className="mb-5 font-display text-[26px] sm:text-[32px] font-medium tracking-[-0.03em] text-[var(--text-primary)]">
                Related demo projects
              </h2>
              <div className="ry-tray grid grid-cols-1 gap-[10px] md:grid-cols-2">
                {relatedProjects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    className="ry-tile group flex flex-col justify-between gap-4 p-[24px] no-underline transition-colors hover:border-[var(--border-strong)]"
                  >
                    <div>
                      <p className="text-[12px] font-medium text-[var(--color-primary)]">
                        {project.badge} · {project.tradeExample}
                      </p>
                      <h3 className="mt-2 font-display text-[22px] font-medium tracking-[-0.02em] text-[var(--text-primary)] group-hover:text-[var(--color-primary)]">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-[1.58] text-[var(--text-secondary)]">
                        {project.summary}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--text-primary)]">
                      <span>View demo project</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </SiteShell>
  );
}
