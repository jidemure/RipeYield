'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Lock, X } from 'lucide-react';
import {
  BUSINESS,
  SERVICES_DATA,
  formatUsd,
  type QuoteFeatureOption,
  type ServiceId,
} from '@/lib/ripeyield-data';
import { useRipeyield } from './ThemeAndLocaleProvider';

interface QuoteResult {
  referenceId: string;
  total: number;
  serviceName: string;
  typeLabel: string;
  callConsent: boolean;
  savedToDatabase?: boolean;
  emailSent?: boolean;
  webhookConnected: boolean;
  items: { id: string; label: string; price: number }[];
}

function getInitialSelectedIds(serviceId: ServiceId): string[] {
  const svc = SERVICES_DATA.find((s) => s.id === serviceId);
  if (!svc) return [];
  return svc.quoteFeatures.filter((f) => f.required).map((f) => f.id);
}

export function CustomPricingModal() {
  const { quoteOpen, quoteInitialServiceId, closeQuote } = useRipeyield();

  if (!quoteOpen) return null;

  return (
    <CustomPricingModalInner
      key={quoteInitialServiceId}
      initialServiceId={quoteInitialServiceId}
      closeQuote={closeQuote}
    />
  );
}

function CustomPricingModalInner({
  initialServiceId,
  closeQuote,
}: {
  initialServiceId: ServiceId;
  closeQuote: () => void;
}) {
  const initialSvc =
    SERVICES_DATA.find((s) => s.id === initialServiceId) ?? SERVICES_DATA[0];

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [serviceId, setServiceId] = useState<ServiceId>(initialSvc.id);
  const [typeId, setTypeId] = useState<string>(initialSvc.quoteTypes[0]?.id ?? '');
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    getInitialSelectedIds(initialSvc.id)
  );

  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [callConsent, setCallConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<QuoteResult | null>(null);

  const dialogRef = useRef<HTMLDivElement>(null);

  const service = useMemo(
    () => SERVICES_DATA.find((s) => s.id === serviceId) ?? SERVICES_DATA[0],
    [serviceId]
  );

  // Escape key & scroll lock
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuote();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [closeQuote]);

  const handleSelectService = (nextId: ServiceId) => {
    const nextSvc = SERVICES_DATA.find((s) => s.id === nextId) ?? SERVICES_DATA[0];
    setServiceId(nextSvc.id);
    setTypeId(nextSvc.quoteTypes[0]?.id ?? '');
    setSelectedIds(getInitialSelectedIds(nextSvc.id));
    setErrorMsg('');
  };

  const handleToggleFeature = (feature: QuoteFeatureOption) => {
    if (feature.required) return;

    setSelectedIds((prev) => {
      const next = new Set(prev);

      if (next.has(feature.id)) {
        next.delete(feature.id);
        // Cascade uncheck any dependent bundles if prerequisite is removed
        let changed = true;
        while (changed) {
          changed = false;
          for (const candidate of service.quoteFeatures) {
            if (
              candidate.requiresFeatureId &&
              next.has(candidate.id) &&
              !next.has(candidate.requiresFeatureId)
            ) {
              next.delete(candidate.id);
              changed = true;
            }
          }
        }
      } else {
        if (feature.requiresFeatureId && !next.has(feature.requiresFeatureId)) {
          return prev;
        }
        next.add(feature.id);
      }

      return Array.from(next);
    });
  };

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);
  const selectedType = service.quoteTypes.find((t) => t.id === typeId) ?? service.quoteTypes[0];

  const runningTotal = useMemo(() => {
    return service.quoteFeatures
      .filter((f) => f.required || selectedSet.has(f.id))
      .reduce((sum, f) => sum + f.price, 0);
  }, [service, selectedSet]);

  const selectedCount = useMemo(() => {
    return service.quoteFeatures.filter((f) => f.required || selectedSet.has(f.id)).length;
  }, [service, selectedSet]);

  const handleNext = () => {
    setErrorMsg('');
    if (step === 1) {
      if (!typeId || !service.quoteTypes.some((t) => t.id === typeId)) {
        setTypeId(service.quoteTypes[0]?.id ?? '');
      }
      setStep(2);
    } else if (step === 2) {
      if (!selectedType) {
        setErrorMsg('Please choose a project type.');
        return;
      }
      setStep(3);
    } else if (step === 3) {
      if (selectedCount === 0) {
        setErrorMsg('Please tick at least one feature to continue.');
        return;
      }
      setStep(4);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !businessName.trim() || !email.trim() || !phone.trim()) {
      setErrorMsg('Please fill in your name, business name, email, and phone number.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceId: service.id,
          typeId: selectedType.id,
          selectedFeatureIds: selectedIds,
          name: name.trim(),
          businessName: businessName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          notes: notes.trim(),
          callConsent,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || `Something went wrong. Please email ${BUSINESS.email}.`);
        return;
      }
      setResult(data as QuoteResult);
    } catch {
      setErrorMsg(`Could not reach the server. Please email ${BUSINESS.email} directly.`);
    } finally {
      setSubmitting(false);
    }
  };

  const progressPct = result ? 100 : (step / 4) * 100;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-pricing-title"
      onClick={closeQuote}
    >
      <div
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-[700px] max-h-[92vh] flex-col overflow-hidden rounded-[24px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--shadow-float)]"
      >
        {/* Top bar with progress bar */}
        <div className="shrink-0 border-b border-[var(--border-hairline)] px-5 sm:px-7 pt-5 pb-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[12px] font-medium text-[var(--color-primary)]">
                {result ? 'Quote request received' : `Step ${step} of 4`}
              </p>
              <h2
                id="custom-pricing-title"
                className="mt-0.5 font-display text-[22px] sm:text-[26px] font-medium tracking-[-0.03em] text-[var(--text-primary)]"
              >
                {result ? 'Your custom quote summary' : 'Get custom pricing'}
              </h2>
            </div>

            <button
              type="button"
              onClick={closeQuote}
              aria-label="Close custom pricing pop-up"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--text-primary)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div
            className="mt-4 h-[6px] w-full overflow-hidden rounded-full bg-[var(--bg-surface-muted)]"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Quote builder progress"
          >
            <div
              className="h-full rounded-full bg-[var(--color-primary)] transition-all duration-300 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5">
          {result ? (
            <div className="space-y-5">
              <div className="flex items-start gap-3 rounded-[16px] bg-[var(--color-primary-soft)] p-4">
                <CheckCircle2
                  className="mt-0.5 h-6 w-6 shrink-0 text-[var(--color-primary)]"
                  aria-hidden="true"
                />
                <div className="text-[15px] leading-[1.55] text-[var(--text-primary)]">
                  <p className="font-medium">
                    Thanks, {name.trim()}. Reference {result.referenceId}.
                  </p>
                  <p className="mt-1 text-[var(--text-secondary)]">
                    {result.webhookConnected && result.callConsent
                      ? 'Your quote is saved, an itemized summary is on its way, and an automated call and text update will follow since you opted in.'
                      : result.emailSent
                      ? 'Your quote is saved and an itemized copy has been emailed to you. No automated call will be placed.'
                      : result.savedToDatabase
                      ? `Your itemized estimate (${formatUsd(result.total)} USD) has been saved for Joel to review. You can also reply directly to ${BUSINESS.email} with reference ${result.referenceId}.`
                      : `Your itemized estimate (${formatUsd(result.total)} USD) was calculated. Please email ${BUSINESS.email} with reference ${result.referenceId} to receive your formal written quote.`}
                  </p>
                </div>
              </div>

              <div className="rounded-[16px] border border-[var(--border-hairline)] p-4">
                <p className="text-[13px] text-[var(--text-muted)]">
                  {result.serviceName} · {result.typeLabel}
                </p>
                <ul className="mt-3 divide-y divide-[var(--border-hairline)] list-none p-0 m-0">
                  {result.items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-4 py-2 text-[14px]"
                    >
                      <span className="text-[var(--text-primary)]">{item.label}</span>
                      <span className="font-medium tabular-nums text-[var(--text-primary)]">
                        {formatUsd(item.price)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex items-center justify-between border-t border-[var(--border-strong)] pt-3">
                  <span className="text-[15px] font-medium text-[var(--text-primary)]">
                    Estimated total (USD)
                  </span>
                  <span className="font-display text-[26px] font-medium tabular-nums text-[var(--color-primary)]">
                    {formatUsd(result.total)}
                  </span>
                </div>
              </div>

              <p className="text-[13px] text-[var(--text-muted)]">{BUSINESS.paymentTerms}</p>

              <button
                type="button"
                onClick={closeQuote}
                className="h-[46px] w-full rounded-[10px] bg-[var(--color-primary)] text-[15px] font-medium text-[var(--color-primary-fg)] hover:bg-[var(--color-primary-hover)] transition-colors active:scale-[0.985] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
              >
                Done
              </button>
            </div>
          ) : step === 1 ? (
            <fieldset className="space-y-3 border-0 p-0 m-0">
              <legend className="text-[16px] font-medium text-[var(--text-primary)] mb-3">
                Which service do you need?
              </legend>
              <div className="grid grid-cols-1 gap-2.5">
                {SERVICES_DATA.map((svc) => {
                  const active = svc.id === serviceId;
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => handleSelectService(svc.id)}
                      aria-pressed={active}
                      className={`flex w-full items-center justify-between gap-4 rounded-[14px] border p-4 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
                        active
                          ? 'border-[var(--color-primary)] bg-[var(--color-primary-soft)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <span className="block min-w-0">
                        <span className="block text-[16px] font-medium text-[var(--text-primary)]">
                          {svc.name}
                        </span>
                        <span className="block mt-0.5 text-[13px] text-[var(--text-muted)]">
                          {svc.tagline}
                        </span>
                      </span>
                      <span className="shrink-0 text-[13px] font-medium tabular-nums text-[var(--color-primary)]">
                        From {svc.startingPrice}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ) : step === 2 ? (
            <fieldset className="space-y-3 border-0 p-0 m-0">
              <legend className="text-[16px] font-medium text-[var(--text-primary)] mb-3">
                What type of {service.shortTitle.toLowerCase()} project fits best?
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {service.quoteTypes.map((opt) => {
                  const active = opt.id === selectedType.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTypeId(opt.id)}
                      aria-pressed={active}
                      className={`flex flex-col items-start gap-1 rounded-[14px] border p-4 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
                        active
                          ? 'border-[var(--color-primary)] bg-[var(--color-primary-soft)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <span className="flex w-full items-center justify-between gap-2">
                        <span className="text-[15px] font-medium text-[var(--text-primary)]">
                          {opt.label}
                        </span>
                        {active ? (
                          <Check className="h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                        ) : null}
                      </span>
                      <span className="text-[13px] leading-[1.45] text-[var(--text-muted)]">
                        {opt.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ) : step === 3 ? (
            <fieldset className="space-y-3 border-0 p-0 m-0">
              <legend className="text-[16px] font-medium text-[var(--text-primary)] mb-1">
                Pick the features you want for {selectedType.label}
              </legend>
              <p className="text-[13px] text-[var(--text-muted)] mb-3">
                Required items are ticked automatically. Your running total stays visible below.
              </p>

              <div className="grid grid-cols-1 gap-2">
                {service.quoteFeatures.map((feature) => {
                  const isChecked = Boolean(feature.required || selectedSet.has(feature.id));
                  const prerequisiteMissing = Boolean(
                    feature.requiresFeatureId && !selectedSet.has(feature.requiresFeatureId)
                  );
                  const disabled = Boolean(feature.required || prerequisiteMissing);

                  return (
                    <label
                      key={feature.id}
                      className={`flex items-center justify-between gap-3 rounded-[12px] border px-4 py-3 transition-colors ${
                        isChecked
                          ? 'border-[var(--color-primary)] bg-[var(--color-primary-soft)]'
                          : prerequisiteMissing
                          ? 'border-[var(--border-hairline)] bg-[var(--bg-surface-muted)]/50 opacity-65'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] cursor-pointer'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          disabled={disabled}
                          onChange={() => handleToggleFeature(feature)}
                          className="h-4 w-4 shrink-0 rounded accent-[var(--color-primary)] cursor-pointer disabled:cursor-not-allowed"
                        />
                        <span className="block min-w-0">
                          <span className="flex flex-wrap items-center gap-2 text-[15px] font-medium text-[var(--text-primary)]">
                            <span>{feature.label}</span>
                            {feature.required ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-primary)]">
                                <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                                Required
                              </span>
                            ) : null}
                          </span>
                          {feature.note ? (
                            <span className="block text-[12px] text-[var(--text-muted)]">
                              {feature.note}
                            </span>
                          ) : null}
                        </span>
                      </span>
                      <span className="shrink-0 text-[15px] font-medium tabular-nums text-[var(--text-primary)]">
                        {formatUsd(feature.price)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ) : (
            <form id="custom-quote-form" onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="q-name" className="block mb-1 text-[13px] font-medium text-[var(--text-primary)]">
                    Name *
                  </label>
                  <input
                    id="q-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Miller"
                    className="h-[44px] w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)]/50 px-3.5 text-[15px] text-[var(--text-primary)] focus:border-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/40"
                  />
                </div>
                <div>
                  <label htmlFor="q-business" className="block mb-1 text-[13px] font-medium text-[var(--text-primary)]">
                    Business name *
                  </label>
                  <input
                    id="q-business"
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Miller Heating & Air"
                    className="h-[44px] w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)]/50 px-3.5 text-[15px] text-[var(--text-primary)] focus:border-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/40"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="q-email" className="block mb-1 text-[13px] font-medium text-[var(--text-primary)]">
                    Email *
                  </label>
                  <input
                    id="q-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@yourbusiness.com"
                    className="h-[44px] w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)]/50 px-3.5 text-[15px] text-[var(--text-primary)] focus:border-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/40"
                  />
                </div>
                <div>
                  <label htmlFor="q-phone" className="block mb-1 text-[13px] font-medium text-[var(--text-primary)]">
                    Phone *
                  </label>
                  <input
                    id="q-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(555) 234-5678"
                    className="h-[44px] w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)]/50 px-3.5 text-[15px] text-[var(--text-primary)] focus:border-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/40"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="q-notes" className="block mb-1 text-[13px] font-medium text-[var(--text-primary)]">
                  Notes (optional)
                </label>
                <textarea
                  id="q-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share your website link (if you have one), trade, or anything else Joel should know."
                  className="w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)]/50 p-3.5 text-[15px] text-[var(--text-primary)] focus:border-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/40"
                />
              </div>

              {/* Separate unticked consent checkbox — optional, form can be sent without ticking */}
              <label className="flex items-start gap-3 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={callConsent}
                  onChange={(e) => setCallConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 rounded accent-[var(--color-primary)] cursor-pointer"
                />
                <span className="text-[13px] leading-[1.5] text-[var(--text-secondary)]">
                  {BUSINESS.consentLabel}
                </span>
              </label>
            </form>
          )}

          {errorMsg ? (
            <p
              role="alert"
              className="mt-4 rounded-[10px] border border-red-300 bg-red-50 px-3.5 py-2.5 text-[14px] text-red-900 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
            >
              {errorMsg}
            </p>
          ) : null}
        </div>

        {/* Sticky footer with running total & navigation */}
        {!result ? (
          <div className="shrink-0 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 sm:px-7 py-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="text-[12px] text-[var(--text-muted)]">
                  Estimated total ({selectedCount} {selectedCount === 1 ? 'item' : 'items'})
                </p>
                <p className="font-display text-[24px] font-medium leading-none tracking-[-0.03em] tabular-nums text-[var(--color-primary)]">
                  {formatUsd(runningTotal)}{' '}
                  <span className="text-[13px] font-normal text-[var(--text-muted)]">USD</span>
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMsg('');
                      setStep((prev) => (prev - 1) as 1 | 2 | 3 | 4);
                    }}
                    className="inline-flex h-[44px] items-center justify-center gap-1.5 rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition-colors active:scale-[0.985] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Back</span>
                  </button>
                ) : null}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex h-[44px] flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-[10px] bg-[var(--color-primary)] px-5 text-[14px] font-medium text-[var(--color-primary-fg)] hover:bg-[var(--color-primary-hover)] transition-colors active:scale-[0.985] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="custom-quote-form"
                    disabled={submitting}
                    className="inline-flex h-[44px] flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-[10px] bg-[var(--color-primary)] px-5 text-[14px] font-medium text-[var(--color-primary-fg)] hover:bg-[var(--color-primary-hover)] disabled:opacity-60 transition-colors active:scale-[0.985] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
                  >
                    <span>{submitting ? 'Sending…' : 'Send quote request'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
