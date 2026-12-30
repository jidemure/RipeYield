'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { PROCESS_STEPS } from '@/lib/ripeyield-data';
import { KineticButton } from './KineticButton';
import { SectionKicker } from './SectionHeader';
import { ToolsLogoStrip } from './ToolsSection';
import { useRipeyield } from './ThemeAndLocaleProvider';

const STEP_ANGLE = 45;
const STICKY_TOP = 88;
const DIAL_TOP_OFFSET = 66;
const SMOOTH_SPRING = { stiffness: 120, damping: 28, mass: 0.4 };
const TICK_ANGLES = Array.from({ length: 24 }, (_, i) => i * 15);

function formatStepParts(output: string): string[] {
  return output
    .split('+')
    .map((part) => part.trim())
    .filter(Boolean);
}

interface UprightArcBadgeProps {
  step: string;
  title: string;
  idx: number;
  isActive: boolean;
  angleDeg: MotionValue<number>;
  radius: number;
  onSelect: (idx: number) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => void;
}

/**
 * Moves directly along the circle's polar (x, y) rim coordinates so the badge
 * and number ALWAYS stay 100% upright, crisp, and locked on the ring edge.
 */
function UprightArcBadge({
  step,
  title,
  idx,
  isActive,
  angleDeg,
  radius,
  onSelect,
  onKeyDown,
}: UprightArcBadgeProps) {
  const baseAngle = idx * STEP_ANGLE;

  const x = useTransform(angleDeg, (deg) => {
    const rad = ((baseAngle - deg) * Math.PI) / 180;
    return radius * Math.sin(rad);
  });

  const y = useTransform(angleDeg, (deg) => {
    const rad = ((baseAngle - deg) * Math.PI) / 180;
    return radius * (1 - Math.cos(rad));
  });

  const opacity = useTransform(angleDeg, (deg) => {
    const delta = Math.abs(baseAngle - deg);
    if (delta <= 62) return 1;
    if (delta >= 98) return 0;
    return 1 - (delta - 62) / 36;
  });

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(idx)}
      onKeyDown={(e) => onKeyDown(e, idx)}
      aria-pressed={isActive}
      aria-label={`Step ${step}: ${title}`}
      style={{ x, y, opacity }}
      className="pointer-events-auto absolute left-1/2 -ml-[22px] -mt-[22px] flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-[8px] will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-[calc(100%+6px)] left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--text-muted)] transition-all duration-200 ${
          isActive ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
        }`}
      >
        Step
      </span>

      <span
        className={`flex h-[44px] w-[44px] items-center justify-center rounded-[8px] border font-display text-[18px] font-medium leading-none tabular-nums transition-colors duration-200 ${
          isActive
            ? 'border-[var(--color-primary-hover)] bg-[var(--color-primary)] text-[var(--color-primary-fg)] shadow-[0_6px_18px_-6px_rgba(31,107,69,0.45)] dark:shadow-[0_6px_20px_-6px_rgba(95,191,138,0.45)]'
            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] shadow-[0_2.5px_6px_rgba(28,36,31,0.08)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] dark:shadow-[0_2.5px_8px_rgba(0,0,0,0.4)]'
        }`}
      >
        {step}
      </span>
    </motion.button>
  );
}

export function ProcessSection() {
  const { openQuote } = useRipeyield();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [dialRadius, setDialRadius] = useState(580);

  const totalSteps = PROCESS_STEPS.length;
  const maxRotation = (totalSteps - 1) * STEP_ANGLE;
  const activeStep = PROCESS_STEPS[activeIndex] ?? PROCESS_STEPS[0];
  const outputParts = formatStepParts(activeStep.output);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 88px', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, SMOOTH_SPRING);
  const driverProgress = reducedMotion ? scrollYProgress : smoothProgress;

  // One single source of truth for ring rotation, badge positions, and active state
  const activeAngleDeg = useTransform(driverProgress, [0, 1], [0, maxRotation]);
  const ringRotate = useTransform(activeAngleDeg, (deg) => -deg);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(mq.matches);
    updateMotion();
    mq.addEventListener('change', updateMotion);

    const updateRadius = () => {
      setDialRadius(window.innerWidth >= 1200 ? 580 : 430);
    };
    updateRadius();
    window.addEventListener('resize', updateRadius, { passive: true });

    return () => {
      mq.removeEventListener('change', updateMotion);
      window.removeEventListener('resize', updateRadius);
    };
  }, []);

  useMotionValueEvent(driverProgress, 'change', (latest) => {
    if (typeof window === 'undefined' || window.innerWidth < 810) return;
    const clamped = Math.max(0, Math.min(1, latest));
    const nextIndex = Math.min(totalSteps - 1, Math.round(clamped * (totalSteps - 1)));
    setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
  });

  const handleSelectStep = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(totalSteps - 1, index));

      if (typeof window === 'undefined' || window.innerWidth < 810) {
        setActiveIndex(clamped);
        return;
      }

      const el = trackRef.current;
      if (!el) {
        setActiveIndex(clamped);
        return;
      }

      const rect = el.getBoundingClientRect();
      const scrollable = rect.height - (window.innerHeight - STICKY_TOP);
      if (scrollable <= 0) {
        setActiveIndex(clamped);
        return;
      }

      const targetRatio = totalSteps > 1 ? clamped / (totalSteps - 1) : 0;
      const docTop = window.scrollY + rect.top - STICKY_TOP + scrollable * targetRatio;

      window.scrollTo({
        top: Math.max(0, docTop),
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    },
    [totalSteps, reducedMotion]
  );

  const handleStepKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      handleSelectStep((idx + 1) % totalSteps);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      handleSelectStep((idx - 1 + totalSteps) % totalSteps);
    }
  };

  const formattedTotal = String(totalSteps).padStart(2, '0');
  const dialSize = dialRadius * 2;

  return (
    <section
      id="process"
      className="w-full overflow-x-clip px-5 min-[810px]:px-8 min-[1200px]:px-[70px] pb-[76px] min-[810px]:pb-[96px] min-[1200px]:pb-[128px]"
    >
      <div className="mx-auto flex w-full max-w-[1300px] flex-col gap-[36px] min-[810px]:gap-[48px]">
        {/* Sticky Scroll Showcase on Tablet/Desktop; Compact Interactive Card on Mobile */}
        <div ref={trackRef} className="relative w-full min-[810px]:min-h-[240vh]">
          <div className="flex w-full flex-col items-center gap-[20px] min-[810px]:sticky min-[810px]:top-[88px] min-[810px]:gap-[24px]">
            {/* Centered Header Block */}
            <div className="flex w-full max-w-[700px] flex-col items-center gap-[12px] px-2 text-center">
              <SectionKicker label="Process" />

              <h2 className="font-display text-[32px] font-medium leading-[1.15] tracking-[-0.03em] text-[var(--text-primary)] text-balance sm:text-[40px] min-[1200px]:text-[52px]">
                Simple steps from quote to launch
              </h2>
            </div>

            {/* Desktop & Tablet Semicircle Rotating Dial */}
            <div className="relative hidden w-full max-w-[1200px] flex-col items-center overflow-hidden pt-[144px] pb-[24px] min-[810px]:flex min-[1200px]:pt-[156px] min-[1200px]:pb-[28px]">
              {/* Rotating Circular Ring Surface with subtle tick marks */}
              <motion.div
                aria-hidden="true"
                style={{
                  rotate: ringRotate,
                  width: dialSize,
                  height: dialSize,
                  marginLeft: -dialRadius,
                  top: DIAL_TOP_OFFSET,
                }}
                className="pointer-events-none absolute left-1/2 z-0 rounded-full bg-[var(--bg-surface-muted)] p-[12px] shadow-[inset_0_0_6px_0_rgba(28,36,31,0.12)] will-change-transform dark:shadow-[inset_0_0_12px_0_rgba(0,0,0,0.45)]"
              >
                <div className="h-full w-full rounded-full border border-[var(--bg-surface)] bg-[var(--bg-surface-muted)]" />
                {TICK_ANGLES.map((tick) => (
                  <span
                    key={tick}
                    className="pointer-events-none absolute inset-0"
                    style={{ transform: `rotate(${tick}deg)` }}
                  >
                    <span className="absolute left-1/2 top-[22px] h-[6px] w-[1.5px] -ml-[0.75px] rounded-full bg-[var(--border-divider)]" />
                  </span>
                ))}
              </motion.div>

              {/* Upright Polar-Positioned Step Badges (always right-side up!) */}
              <div
                aria-label="Process steps"
                role="group"
                className="pointer-events-none absolute inset-x-0 z-20"
                style={{ top: DIAL_TOP_OFFSET }}
              >
                {PROCESS_STEPS.map((step, idx) => (
                  <UprightArcBadge
                    key={step.step}
                    step={step.step}
                    title={step.title}
                    idx={idx}
                    isActive={idx === activeIndex}
                    angleDeg={activeAngleDeg}
                    radius={dialRadius}
                    onSelect={handleSelectStep}
                    onKeyDown={handleStepKeyDown}
                  />
                ))}
              </div>

              {/* Bottom Canvas Fade Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[160px]"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 0%, var(--bg-canvas) 82%, var(--bg-canvas) 100%)',
                }}
              />

              {/* Centered Active Step Content */}
              <div className="relative z-10 flex w-full max-w-[390px] flex-col items-center gap-[20px] text-center">
                <div className="flex min-h-[196px] w-full flex-col items-center justify-center min-[1200px]:min-h-[208px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeStep.step}
                      initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: reducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="flex w-full flex-col items-center gap-[18px]"
                    >
                      <div className="flex w-full flex-col items-center gap-[8px]">
                        <h3 className="font-display text-[26px] font-medium leading-[1.2] tracking-[-0.03em] text-[var(--text-primary)] text-balance min-[1200px]:text-[28px]">
                          {activeStep.title}
                        </h3>
                        <p className="text-[15px] leading-[1.55] text-[var(--text-secondary)] text-balance min-[1200px]:text-[16px]">
                          {activeStep.summary}
                        </p>
                      </div>

                      <div className="flex w-full flex-wrap items-center justify-center gap-x-[10px] gap-y-[6px] border-y border-dashed border-[var(--border-divider)] py-[16px]">
                        {outputParts.map((part, partIdx) => (
                          <React.Fragment key={part}>
                            {partIdx > 0 ? (
                              <span
                                aria-hidden="true"
                                className="h-[4px] w-[4px] shrink-0 rounded-full bg-[var(--text-muted)]"
                              />
                            ) : null}
                            <span className="text-[12px] font-semibold uppercase tracking-[0.12em] leading-none text-[var(--text-muted)]">
                              {part}
                            </span>
                          </React.Fragment>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <KineticButton
                  label="Get started"
                  variant="primary"
                  onClick={() => openQuote('web-design-development')}
                />

                {/* Step Counter & Recessed Indicator Dots */}
                <div className="flex w-full flex-col items-center gap-[10px] pt-[8px]">
                  <div className="flex items-center justify-center text-[12px] font-semibold uppercase tracking-[0.15em] leading-none tabular-nums">
                    <span className="text-[var(--text-primary)]">{activeStep.step}</span>
                    <span className="text-[var(--text-muted)]">/{formattedTotal}</span>
                  </div>

                  <div className="flex items-center justify-center gap-[2px]" role="group" aria-label="Select process step">
                    {PROCESS_STEPS.map((step, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={step.step}
                          type="button"
                          onClick={() => handleSelectStep(idx)}
                          onKeyDown={(e) => handleStepKeyDown(e, idx)}
                          aria-pressed={isActive}
                          aria-label={`Go to step ${step.step}: ${step.title}`}
                          className="group flex h-[22px] w-[22px] cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                        >
                          <span
                            className={`block h-[8px] w-[8px] rounded-full transition-all duration-200 ${
                              isActive
                                ? 'scale-110 bg-[var(--color-primary)] shadow-[inset_0_2px_4px_-2px_rgba(28,36,31,0.22)]'
                                : 'bg-[var(--bg-surface-muted)] shadow-[inset_0_2px_4px_-2px_rgba(28,36,31,0.22),inset_0_1px_1px_rgba(28,36,31,0.16)] group-hover:bg-[var(--border-strong)] dark:shadow-[inset_0_2px_4px_-2px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(0,0,0,0.5)]'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Interactive Dial Card */}
            <div className="relative flex w-full flex-col items-center overflow-hidden rounded-[22px] border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] px-5 pt-10 pb-7 shadow-[inset_0_0_6px_0_rgba(28,36,31,0.08)] dark:shadow-[inset_0_0_12px_0_rgba(0,0,0,0.4)] min-[810px]:hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[34px] h-[520px] w-[520px] -translate-x-1/2 rounded-full border border-[var(--bg-surface)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[120px]"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 0%, var(--bg-canvas) 92%, var(--bg-canvas) 100%)',
                }}
              />

              {/* Mobile Step Badge Strip */}
              <div
                className="relative z-10 mb-7 flex w-full items-end justify-center gap-2.5"
                role="group"
                aria-label="Process steps"
              >
                {PROCESS_STEPS.map((step, idx) => {
                  const isActive = idx === activeIndex;
                  const distance = Math.abs(idx - activeIndex);
                  const verticalOffset = distance === 0 ? 0 : distance === 1 ? 6 : 14;

                  return (
                    <button
                      key={step.step}
                      type="button"
                      onClick={() => handleSelectStep(idx)}
                      onKeyDown={(e) => handleStepKeyDown(e, idx)}
                      aria-pressed={isActive}
                      aria-label={`Step ${step.step}: ${step.title}`}
                      className="relative flex flex-col items-center gap-[5px] cursor-pointer rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                      style={{
                        transform: `translateY(${verticalOffset}px)`,
                        transition: reducedMotion
                          ? 'none'
                          : 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className={`text-[10px] font-semibold uppercase tracking-[0.14em] leading-none text-[var(--text-muted)] transition-opacity duration-200 ${
                          isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        Step
                      </span>
                      <span
                        className={`flex h-[40px] w-[40px] items-center justify-center rounded-[8px] border font-display text-[16px] font-medium leading-none tabular-nums transition-all duration-200 ${
                          isActive
                            ? 'border-[var(--color-primary-hover)] bg-[var(--color-primary)] text-[var(--color-primary-fg)] shadow-[0_6px_16px_-6px_rgba(31,107,69,0.45)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] shadow-[0_2px_5px_rgba(28,36,31,0.08)]'
                        }`}
                      >
                        {step.step}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Mobile Active Step Content */}
              <div className="relative z-10 flex w-full max-w-[360px] flex-col items-center gap-[18px] text-center">
                <div className="flex min-h-[188px] w-full flex-col items-center justify-center">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeStep.step}
                      initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: reducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="flex w-full flex-col items-center gap-[16px]"
                    >
                      <div className="flex w-full flex-col items-center gap-[8px]">
                        <h3 className="font-display text-[24px] font-medium leading-[1.2] tracking-[-0.03em] text-[var(--text-primary)] text-balance">
                          {activeStep.title}
                        </h3>
                        <p className="text-[15px] leading-[1.55] text-[var(--text-secondary)] text-balance">
                          {activeStep.summary}
                        </p>
                      </div>

                      <div className="flex w-full flex-wrap items-center justify-center gap-x-[10px] gap-y-[6px] border-y border-dashed border-[var(--border-divider)] py-[14px]">
                        {outputParts.map((part, partIdx) => (
                          <React.Fragment key={part}>
                            {partIdx > 0 ? (
                              <span
                                aria-hidden="true"
                                className="h-[4px] w-[4px] shrink-0 rounded-full bg-[var(--text-muted)]"
                              />
                            ) : null}
                            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] leading-none text-[var(--text-muted)]">
                              {part}
                            </span>
                          </React.Fragment>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <KineticButton
                  label="Get started"
                  variant="primary"
                  onClick={() => openQuote('web-design-development')}
                />

                <div className="flex flex-col items-center gap-[8px] pt-[6px]">
                  <div className="flex items-center justify-center text-[11px] font-semibold uppercase tracking-[0.15em] leading-none tabular-nums">
                    <span className="text-[var(--text-primary)]">{activeStep.step}</span>
                    <span className="text-[var(--text-muted)]">/{formattedTotal}</span>
                  </div>
                  <div className="flex items-center justify-center gap-[2px]" role="group" aria-label="Select process step">
                    {PROCESS_STEPS.map((step, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={step.step}
                          type="button"
                          onClick={() => handleSelectStep(idx)}
                          aria-pressed={isActive}
                          aria-label={`Go to step ${step.step}: ${step.title}`}
                          className="flex h-[22px] w-[22px] cursor-pointer items-center justify-center rounded-full"
                        >
                          <span
                            className={`block h-[8px] w-[8px] rounded-full transition-all duration-200 ${
                              isActive
                                ? 'scale-110 bg-[var(--color-primary)]'
                                : 'bg-[var(--bg-surface)] shadow-[inset_0_1.5px_3px_rgba(28,36,31,0.18)]'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Tool Ownership Logo Strip */}
        <ToolsLogoStrip />
      </div>
    </section>
  );
}
