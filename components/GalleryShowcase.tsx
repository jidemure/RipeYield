'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { DEMO_PROJECTS, type DemoProject } from '@/lib/ripeyield-data';

const TOP_ROW: DemoProject[] = [
  DEMO_PROJECTS[0],
  DEMO_PROJECTS[1],
  DEMO_PROJECTS[2],
];

const BOTTOM_ROW: DemoProject[] = [
  DEMO_PROJECTS[3],
  DEMO_PROJECTS[4],
  DEMO_PROJECTS[5],
];

interface TickerRowProps {
  items: DemoProject[];
  direction: 'left' | 'right';
  position: 'top' | 'bottom';
}

const BASE_SPEED_PX_PER_SEC = 22;

function GalleryTickerRow({ items, direction, position }: TickerRowProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLUListElement>(null);
  const offsetRef = useRef(0);
  const initializedRef = useRef(false);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);
  const lastMoveTimeRef = useRef(0);
  const velocityRef = useRef(0);
  const dragDistRef = useRef(0);

  useEffect(() => {
    const dirSign = direction === 'left' ? -1 : 1;
    let rafId = 0;
    let lastTime = performance.now();

    const wrapOffset = (val: number, period: number) => {
      const mod = ((val % period) + period) % period;
      return mod - period;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const trackEl = trackRef.current;
      const groupEl = groupRef.current;

      if (trackEl && groupEl) {
        const period = groupEl.offsetWidth;
        if (period > 0) {
          if (!initializedRef.current) {
            offsetRef.current = position === 'top' ? -period * 0.5 : -period;
            initializedRef.current = true;
          }

          if (!draggingRef.current) {
            const targetVelocity = dirSign * BASE_SPEED_PX_PER_SEC;
            velocityRef.current += (targetVelocity - velocityRef.current) * Math.min(1, dt * 4);
            offsetRef.current = wrapOffset(offsetRef.current + velocityRef.current * dt, period);
          } else {
            offsetRef.current = wrapOffset(offsetRef.current, period);
          }

          trackEl.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [direction, position]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    lastXRef.current = e.clientX;
    lastMoveTimeRef.current = performance.now();
    velocityRef.current = 0;
    dragDistRef.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const now = performance.now();
    const dx = e.clientX - lastXRef.current;
    const dtMs = Math.max(now - lastMoveTimeRef.current, 1);
    lastXRef.current = e.clientX;
    lastMoveTimeRef.current = now;
    dragDistRef.current += Math.abs(dx);
    offsetRef.current += dx;
    velocityRef.current = Math.max(-900, Math.min(900, (dx / dtMs) * 1000));
  };

  const endDrag = () => {
    draggingRef.current = false;
  };

  const cardRadiusClass =
    position === 'top'
      ? 'rounded-[12px] min-[810px]:rounded-t-none min-[810px]:rounded-b-[16px]'
      : 'rounded-[12px] min-[810px]:rounded-t-[16px] min-[810px]:rounded-b-none';

  const renderGroup = (isPrimary: boolean, copyKey: string) => (
    <ul
      ref={isPrimary ? groupRef : undefined}
      aria-hidden={isPrimary ? undefined : 'true'}
      className="flex shrink-0 h-full w-max flex-row items-center list-none p-0 m-0"
    >
      {items.map((item, idx) => (
        <li
          key={`${copyKey}-${item.id}-${idx}`}
          data-item-index={isPrimary ? idx : undefined}
          aria-posinset={isPrimary ? idx + 1 : undefined}
          aria-setsize={isPrimary ? items.length : undefined}
          className="shrink-0 h-full w-[calc(100vw/2)] min-[810px]:w-[calc(100vw/3)] pr-[12px] min-[810px]:pr-[20px] min-[1200px]:pr-[30px]"
        >
          <Link
            href={`/projects/${item.slug}`}
            tabIndex={isPrimary ? 0 : -1}
            onClick={(e) => {
              if (dragDistRef.current >= 6) {
                e.preventDefault();
              }
            }}
            aria-label={`View demo project: ${item.title}`}
            className={`group relative block w-full h-full p-[8px] sm:p-[12px] min-[810px]:p-[20px] ${cardRadiusClass} bg-[var(--gallery-card-bg)] shadow-[inset_0px_0px_6px_0px_var(--gallery-inset-shadow)] cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]`}
          >
            <span className="relative block w-full h-full rounded-[8px] overflow-hidden pointer-events-none">
              <Image
                src={item.image}
                alt={isPrimary ? `${item.title} demo project preview` : ''}
                fill
                sizes="(max-width: 809px) 50vw, 34vw"
                referrerPolicy="no-referrer"
                className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
              <span className="hidden sm:inline-flex absolute top-2.5 left-2.5 rounded-full bg-[var(--bg-surface)]/95 px-2.5 py-1 text-[11px] font-medium text-[var(--color-primary)] shadow-sm">
                Demo project
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      draggable={false}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className={`relative w-full h-[168px] sm:h-[210px] min-[810px]:h-[300px] overflow-x-clip flex items-center cursor-ew-resize select-none touch-pan-y ${
        position === 'top' ? 'order-1' : 'order-3'
      }`}
    >
      <div
        ref={trackRef}
        className="flex h-full w-max flex-row items-center will-change-transform"
      >
        {renderGroup(false, 'prev')}
        {renderGroup(true, 'main')}
        {renderGroup(false, 'next')}
      </div>
    </div>
  );
}

export function GalleryShowcase() {
  return (
    <div
      role="region"
      aria-label="Demo project previews"
      className="relative z-[1] flex flex-col items-center justify-center w-full gap-[16px] min-[810px]:gap-[20px] min-[1200px]:gap-[30px] py-[16px] min-[810px]:py-0 px-0 bg-[var(--gallery-bg)] overflow-x-clip transition-colors duration-200"
    >
      <GalleryTickerRow items={TOP_ROW} direction="left" position="top" />
      <GalleryTickerRow items={BOTTOM_ROW} direction="right" position="bottom" />

      {/* Center medallion using Ripeyield green & warm neutral rings */}
      <div className="order-2 w-full px-[16px] min-[810px]:px-0 min-[810px]:w-auto min-[810px]:contents">
        <div
          className="relative w-full rounded-[20px] p-[6px] z-[4] min-[810px]:z-[3] min-[810px]:absolute min-[810px]:w-[320px] min-[810px]:h-[320px] min-[810px]:rounded-full min-[810px]:p-[10px] min-[810px]:top-[calc(50%-160px)] min-[810px]:left-[calc(50%-160px)] flex items-center justify-center"
          style={{
            background:
              'linear-gradient(180deg, var(--gallery-ring-outer-top) 0%, var(--gallery-ring-outer-bottom) 100%)',
          }}
        >
          <div
            className="w-full min-[810px]:h-full rounded-[14px] min-[810px]:rounded-full p-[2px] flex items-center justify-center"
            style={{
              background:
                'linear-gradient(180deg, var(--gallery-ring-mid-top) 0%, var(--gallery-ring-mid-bottom) 100%)',
              boxShadow:
                '0px 0px 0.22px 0.6px rgba(28, 36, 31, 0.05), 0px 2.7px 3px -1.3px rgba(28, 36, 31, 0.16), 0px 1px 3.5px 1px rgba(28, 36, 31, 0.08)',
            }}
          >
            <div
              className="w-full min-[810px]:h-full rounded-[12px] min-[810px]:rounded-full px-[16px] py-[22px] min-[810px]:p-[38px] flex flex-col items-center justify-center gap-[14px] min-[810px]:gap-[20px]"
              style={{
                background:
                  'linear-gradient(180deg, var(--gallery-disc-top) 0%, var(--gallery-disc-bottom) 100%)',
              }}
            >
              <div className="w-[38px] h-[38px] rounded-[10px] border border-[#E5E2D8] bg-[#FAF8F2] flex items-center justify-center shrink-0">
                <Image
                  src="/assets/aistudio/RipeYield_Favicon_a5c7c2a4.png"
                  alt="Ripeyield mark"
                  width={24}
                  height={24}
                  referrerPolicy="no-referrer"
                  className="h-[22px] w-[22px] object-contain"
                />
              </div>

              <h2 className="font-geist text-[22px] sm:text-[25px] min-[810px]:text-[27px] font-medium tracking-[-0.03em] leading-[1.2] text-center text-balance text-[var(--gallery-heading)] m-0">
                Concept &amp; Demo Builds
              </h2>

              <Link
                href="/#projects"
                className="inline-flex items-center justify-center gap-[8px] px-[20px] py-[10px] rounded-[10px] bg-[var(--color-primary)] text-[var(--color-primary-fg)] font-geist text-[14px] font-medium leading-[1.2] whitespace-nowrap no-underline cursor-pointer transition-colors duration-200 hover:bg-[var(--color-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              >
                Explore demo projects
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Soft left/right edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-y-0 inset-x-[-2px] z-[2]"
        style={{
          background:
            'linear-gradient(90deg, var(--gallery-fade-edge) 0%, rgba(255,255,255,0) 8%, rgba(255,255,255,0) 92%, var(--gallery-fade-edge) 100%)',
        }}
      />
    </div>
  );
}
