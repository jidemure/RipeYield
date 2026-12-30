'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { DEMO_PROJECTS } from '@/lib/ripeyield-data';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

type FilterKey = 'All' | 'Website' | 'Landing Page' | 'Funnel' | 'Web App';

export function WorkSection() {
  const [filter, setFilter] = useState<FilterKey>('All');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const filters: FilterKey[] = ['All', 'Website', 'Landing Page', 'Funnel', 'Web App'];

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const delta = e.key === 'ArrowRight' ? 1 : -1;
    const nextIdx = (idx + delta + filters.length) % filters.length;
    setFilter(filters[nextIdx]);
    tabRefs.current[nextIdx]?.focus();
  };

  const visibleProjects =
    filter === 'All'
      ? DEMO_PROJECTS
      : DEMO_PROJECTS.filter((p) => p.category === filter);

  const leftCol = visibleProjects.filter((_, idx) => idx % 2 === 0);
  const rightCol = visibleProjects.filter((_, idx) => idx % 2 === 1);

  const renderCard = (project: (typeof DEMO_PROJECTS)[number], idx: number) => (
    <Reveal key={project.id} delayMs={idx * 50}>
      <article className="group">
        <Link
          href={`/projects/${project.slug}`}
          className="ry-tray block w-full text-left no-underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
        >
          <span className="ry-tile ry-tile-hover block overflow-hidden">
            {project.isTypographic ? (
              <span className="relative aspect-[4/3] w-full overflow-hidden bg-[#1C241F] p-7 sm:p-9 text-[#F1F3EE] flex flex-col justify-between transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]">
                <span className="flex items-center justify-between text-[12px] text-[#A8B3AB]">
                  <span className="rounded-full bg-[var(--color-accent)] px-2.5 py-0.5 text-[12px] font-medium text-[#1C241F]">
                    {project.badge}
                  </span>
                  <span>{project.category}</span>
                </span>
                <span className="block">
                  <span className="block font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium tracking-[-0.04em] leading-[1.02]">
                    {project.title}
                  </span>
                  <span className="block mt-2 font-script text-[22px] text-[var(--color-accent)] -rotate-1">
                    {project.typographicSubtitle ?? 'sample layout'}
                  </span>
                </span>
                <span className="border-t border-white/15 pt-4 text-[13px] text-[#CDD4CE]">
                  {project.tradeExample}
                </span>
              </span>
            ) : (
              <span className="relative block aspect-[4/3] w-full overflow-hidden bg-[var(--bg-surface-muted)]">
                <Image
                  src={project.image}
                  alt={`${project.title} demo project`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </span>
            )}

            <span className="block p-[22px] sm:p-6">
              <span className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[13px] text-[var(--text-muted)]">
                <span>{project.tradeExample}</span>
                <span className="rounded-full bg-[var(--color-primary-soft)] px-2.5 py-0.5 text-[12px] font-medium text-[var(--color-primary)]">
                  {project.badge}
                </span>
              </span>

              <span className="mt-2.5 flex items-start justify-between gap-4">
                <span className="block">
                  <span className="block font-display text-[22px] sm:text-[25px] font-medium leading-[1.15] tracking-[-0.03em] text-[var(--text-primary)]">
                    {project.title}
                  </span>
                  <span className="block mt-1.5 text-[14px] leading-[1.55] text-[var(--text-muted)] max-w-[46ch]">
                    {project.summary}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-all duration-200 group-hover:border-[var(--color-primary)] group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-primary-fg)]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </span>
            </span>
          </span>
        </Link>
      </article>
    </Reveal>
  );

  return (
    <section id="projects" className="ry-section">
      <div className="ry-section-inner">
        <SectionHeader
          title="Demo projects"
          kicker="Projects"
          kickerTone="primary"
          rightSlot={
            <div className="flex w-full flex-col items-start min-[1200px]:items-end gap-2">
              <div
                role="tablist"
                aria-label="Filter demo projects"
                className="flex flex-wrap items-center gap-1 rounded-[14px] bg-[var(--bg-surface-muted)] p-1"
              >
                {filters.map((item, idx) => {
                  const active = filter === item;
                  return (
                    <button
                      key={item}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      tabIndex={active ? 0 : -1}
                      onClick={() => setFilter(item)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`rounded-[10px] px-3 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
                        active
                          ? 'bg-[var(--color-primary)] text-[var(--color-primary-fg)]'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-start">
          <div className="flex flex-col gap-6 lg:gap-8">
            {leftCol.map((project, idx) => renderCard(project, idx))}
          </div>
          <div className="flex flex-col gap-6 lg:gap-8 md:mt-14">
            {rightCol.map((project, idx) => renderCard(project, idx))}
          </div>
        </div>
      </div>
    </section>
  );
}
