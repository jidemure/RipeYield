'use client';

import React, { useState } from 'react';
import { Check, Globe, Mail, MessageCircle } from 'lucide-react';
import { BUSINESS } from '@/lib/ripeyield-data';
import { KineticButton } from './KineticButton';
import { useRipeyield } from './ThemeAndLocaleProvider';

export function ContactFormSection() {
  const { openQuote } = useRipeyield();

  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [sentInfo, setSentInfo] = useState<{
    referenceId: string;
    savedToDatabase: boolean;
    emailSent: boolean;
    webhookConnected: boolean;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');
    setSending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          businessName: businessName.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || `Could not send message. Please email ${BUSINESS.email}.`);
        return;
      }
      setSentInfo({
        referenceId: data.referenceId,
        savedToDatabase: Boolean(data.savedToDatabase),
        emailSent: Boolean(data.emailSent),
        webhookConnected: Boolean(data.webhookConnected),
      });
      setName('');
      setBusinessName('');
      setEmail('');
      setMessage('');
    } catch {
      setErrorMsg(`Could not reach the server. Please email ${BUSINESS.email} directly.`);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-[14px]">
      <div className="ry-tile lg:col-span-5 flex flex-col justify-between gap-8 p-[28px] sm:p-[34px]">
        <div className="space-y-6">
          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
              <Mail className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[13px] font-medium text-[var(--text-muted)]">Email</p>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="text-[17px] font-medium text-[var(--text-primary)] hover:text-[var(--color-primary)] underline decoration-[var(--border-strong)] underline-offset-4"
              >
                {BUSINESS.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[13px] font-medium text-[var(--text-muted)]">WhatsApp</p>
              <p className="text-[17px] font-medium text-[var(--text-secondary)]">
                {BUSINESS.whatsappDisplay}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
              <Globe className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[13px] font-medium text-[var(--text-muted)]">Location</p>
              <p className="text-[17px] font-medium text-[var(--text-primary)]">
                {BUSINESS.location} · Serving US home service pros
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-[var(--border-hairline)] pt-5">
          <p className="text-[14px] text-[var(--text-muted)] mb-3">
            Want an itemized estimate in minutes?
          </p>
          <KineticButton
            label="Get custom pricing"
            variant="primary"
            fullWidth
            onClick={() => openQuote('web-design-development')}
          />
        </div>
      </div>

      <div className="ry-tile lg:col-span-7 p-[28px] sm:p-[34px]">
        {sentInfo ? (
          <div className="flex h-full flex-col items-start justify-center gap-3 py-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
              <Check className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
            </span>
            <h2 className="font-display text-[26px] font-medium tracking-[-0.03em] text-[var(--text-primary)]">
              Message received ({sentInfo.referenceId})
            </h2>
            <p className="max-w-[52ch] text-[15px] leading-[1.6] text-[var(--text-secondary)]">
              {sentInfo.savedToDatabase || sentInfo.webhookConnected || sentInfo.emailSent
                ? 'Thanks for reaching out. Your message has been saved for Joel to review and reply to.'
                : `For a guaranteed reply, please email ${BUSINESS.email} directly.`}
            </p>
            <button
              type="button"
              onClick={() => setSentInfo(null)}
              className="mt-2 rounded-[10px] border border-[var(--border-strong)] px-4 py-2 text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] cursor-pointer"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="c-name" className="block mb-1 text-[13px] font-medium text-[var(--text-primary)]">
                  Your name *
                </label>
                <input
                  id="c-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Sam Brooks"
                  className="h-[46px] w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)]/50 px-3.5 text-[15px] text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="c-business" className="block mb-1 text-[13px] font-medium text-[var(--text-primary)]">
                  Business name (optional)
                </label>
                <input
                  id="c-business"
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Brooks Plumbing"
                  className="h-[46px] w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)]/50 px-3.5 text-[15px] text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="c-email" className="block mb-1 text-[13px] font-medium text-[var(--text-primary)]">
                Email *
              </label>
              <input
                id="c-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@yourbusiness.com"
                className="h-[46px] w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)]/50 px-3.5 text-[15px] text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="c-message" className="block mb-1 text-[13px] font-medium text-[var(--text-primary)]">
                How can I help? *
              </label>
              <textarea
                id="c-message"
                rows={4}
                required
                minLength={10}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me what trade you are in and what you would like to fix or build."
                className="w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)]/50 p-3.5 text-[15px] text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
              />
            </div>

            {errorMsg ? (
              <p
                role="alert"
                className="rounded-[10px] border border-red-300 bg-red-50 px-3.5 py-2 text-[14px] text-red-900 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
              >
                {errorMsg}
              </p>
            ) : null}

            <KineticButton
              label={sending ? 'Sending…' : 'Send message'}
              type="submit"
              variant="primary"
              disabled={sending}
            />
          </form>
        )}
      </div>
    </div>
  );
}
