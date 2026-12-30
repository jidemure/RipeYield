'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import type { Session } from '@supabase/supabase-js';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  FileText,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  MessageSquare,
  Moon,
  Phone,
  PhoneCall,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Sun,
  Trash2,
  Webhook,
  X,
} from 'lucide-react';
import { BUSINESS, formatUsd } from '@/lib/ripeyield-data';
import {
  getSupabaseBrowserClient,
  isSupabaseClientConfigured,
  supabaseAuthFetch,
} from '@/lib/supabase-client';
import { useRipeyield } from './ThemeAndLocaleProvider';

type StatusValue = 'new' | 'contacted' | 'booked' | 'closed';
type NavSection = 'overview' | 'quotes' | 'messages' | 'consent' | 'settings';

interface QuoteItem {
  id: string;
  label: string;
  price: number;
  required: boolean;
}

interface QuoteRecord {
  kind: 'quote';
  referenceId: string;
  status: StatusValue;
  submittedAt: string;
  currency: string;
  service: { id: string; name: string };
  projectType: { id: string; label: string };
  items: QuoteItem[];
  total: number;
  contact: {
    name: string;
    businessName: string;
    email: string;
    phone: string;
    notes: string;
  };
  consent: {
    automatedCallAndTexts: boolean;
    consentText: string;
    recordedAt: string;
  };
  source: 'direct' | 'webhook';
}

interface ContactRecord {
  kind: 'contact';
  referenceId: string;
  status: StatusValue;
  submittedAt: string;
  contact: {
    name: string;
    businessName: string;
    email: string;
    message: string;
  };
  source: 'direct' | 'webhook';
}

type Submission = QuoteRecord | ContactRecord;

const STATUS_OPTIONS: { value: StatusValue; label: string }[] = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'booked', label: 'Booked' },
  { value: 'closed', label: 'Closed' },
];

const STATUS_STYLES: Record<StatusValue, string> = {
  new: 'bg-[var(--color-primary-soft)] text-[var(--color-primary)]',
  contacted: 'bg-sky-50 text-sky-800 dark:bg-sky-950/50 dark:text-sky-300',
  booked: 'bg-[#1D3227] text-[#5FBF8A]',
  closed: 'bg-[var(--bg-surface-muted)] text-[var(--text-muted)]',
};

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export function AdminInbox() {
  const { theme, toggleTheme } = useRipeyield();
  const supabaseConfigured = isSupabaseClientConfigured();

  const [authReady, setAuthReady] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [activeNav, setActiveNav] = useState<NavSection>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Email/password sign-in state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  // Data state
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | StatusValue>('all');
  const [confirmDeleteRef, setConfirmDeleteRef] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [origin, setOrigin] = useState('');

  const loadSubmissions = useCallback(async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await supabaseAuthFetch('/api/admin/submissions');
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setSubmissions([]);
        setErrorMsg(data.error || 'Could not load submissions.');
        return;
      }
      setSubmissions(Array.isArray(data.submissions) ? (data.submissions as Submission[]) : []);
    } catch {
      setErrorMsg('Could not reach the server. Check your Supabase connection.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const client = getSupabaseBrowserClient();
    if (!client) {
      const id = requestAnimationFrame(() => setAuthReady(true));
      return () => cancelAnimationFrame(id);
    }

    let mounted = true;
    void client.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session);
      setAuthReady(true);
      if (data.session) {
        void loadSubmissions();
      }
    });

    const { data: listener } = client.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      if (nextSession) {
        void loadSubmissions();
      } else {
        setSubmissions([]);
      }
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [loadSubmissions]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (typeof window !== 'undefined') {
        setOrigin(window.location.origin);
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const client = getSupabaseBrowserClient();
    if (!client) return;
    setSigningIn(true);
    setErrorMsg('');
    try {
      const { error } = await client.auth.signInWithPassword({
        email: loginEmail.trim(),
        password: loginPassword,
      });
      if (error) {
        setErrorMsg(error.message || 'Invalid email or password.');
        return;
      }
      setLoginPassword('');
    } catch {
      setErrorMsg('Could not sign in right now. Please try again.');
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    const client = getSupabaseBrowserClient();
    if (!client) return;
    await client.auth.signOut();
    setSubmissions([]);
    setErrorMsg('');
  };

  const handleStatusChange = async (referenceId: string, status: StatusValue) => {
    setErrorMsg('');
    try {
      const res = await supabaseAuthFetch('/api/admin/submissions', {
        method: 'PATCH',
        body: JSON.stringify({ referenceId, status }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Could not update status.');
        return;
      }
      setSubmissions((prev) =>
        prev.map((item) => (item.referenceId === referenceId ? { ...item, status } : item))
      );
    } catch {
      setErrorMsg('Could not update status right now.');
    }
  };

  const handleDelete = async (referenceId: string) => {
    setErrorMsg('');
    try {
      const res = await supabaseAuthFetch(
        `/api/admin/submissions?referenceId=${encodeURIComponent(referenceId)}`,
        { method: 'DELETE' }
      );
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Could not delete submission.');
        return;
      }
      setSubmissions((prev) => prev.filter((item) => item.referenceId !== referenceId));
      setConfirmDeleteRef(null);
    } catch {
      setErrorMsg('Could not delete submission right now.');
    }
  };

  const handleDownloadCsv = async () => {
    setErrorMsg('');
    try {
      const res = await supabaseAuthFetch('/api/admin/submissions?format=csv');
      if (!res.ok) {
        setErrorMsg('Could not export CSV.');
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'ripeyield-submissions.csv';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch {
      setErrorMsg('Could not export CSV.');
    }
  };

  const copyText = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const webhookUrl = origin ? `${origin}/api/webhook/quotes` : '/api/webhook/quotes';

  const quotes = useMemo(
    () => submissions.filter((s) => s.kind === 'quote') as QuoteRecord[],
    [submissions]
  );
  const messages = useMemo(
    () => submissions.filter((s) => s.kind === 'contact') as ContactRecord[],
    [submissions]
  );
  const consentedQuotes = useMemo(
    () => quotes.filter((q) => q.consent.automatedCallAndTexts),
    [quotes]
  );

  const metrics = useMemo(() => {
    const newQuotes = quotes.filter((q) => q.status === 'new').length;
    const totalPipeline = quotes
      .filter((q) => q.status !== 'closed')
      .reduce((sum, q) => sum + q.total, 0);

    const byService = new Map<string, { count: number; total: number }>();
    for (const q of quotes) {
      const curr = byService.get(q.service.name) ?? { count: 0, total: 0 };
      byService.set(q.service.name, { count: curr.count + 1, total: curr.total + q.total });
    }

    return {
      total: submissions.length,
      quotesCount: quotes.length,
      messagesCount: messages.length,
      newQuotes,
      consented: consentedQuotes.length,
      totalPipeline,
      serviceBreakdown: Array.from(byService.entries()).sort((a, b) => b[1].total - a[1].total),
    };
  }, [submissions, quotes, messages, consentedQuotes]);

  const matchesSearch = useCallback(
    (item: Submission) => {
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      const haystack = [
        item.referenceId,
        item.contact.name,
        item.contact.businessName,
        item.contact.email,
        item.kind === 'quote' ? `${item.service.name} ${item.projectType.label}` : item.contact.message,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    },
    [searchQuery]
  );

  const filteredQuotes = useMemo(
    () =>
      quotes.filter(
        (q) => (statusFilter === 'all' || q.status === statusFilter) && matchesSearch(q)
      ),
    [quotes, statusFilter, matchesSearch]
  );

  const filteredMessages = useMemo(
    () =>
      messages.filter(
        (m) => (statusFilter === 'all' || m.status === statusFilter) && matchesSearch(m)
      ),
    [messages, statusFilter, matchesSearch]
  );

  const navItems: {
    id: NavSection;
    label: string;
    icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
    badge?: number;
  }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'quotes', label: 'Quotes', icon: FileText, badge: metrics.newQuotes || undefined },
    { id: 'messages', label: 'Messages', icon: MessageSquare, badge: messages.filter((m) => m.status === 'new').length || undefined },
    { id: 'consent', label: 'Call Consent', icon: PhoneCall, badge: consentedQuotes.length || undefined },
    { id: 'settings', label: 'Webhook & Setup', icon: Settings },
  ];

  const sectionTitle: Record<NavSection, string> = {
    overview: 'Dashboard Overview',
    quotes: 'Custom Quote Requests',
    messages: 'Contact Messages',
    consent: 'Call & SMS Consent Log',
    settings: 'Webhook & Supabase Setup',
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[var(--bg-dark-card)] text-[#F1F3EE]">
      <div>
        {/* Brand header inside dark green sidebar */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
          <Link href="/" className="flex items-center gap-2.5 no-underline">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#1F6B45] font-display text-[17px] font-semibold text-white">
              R
              <span
                aria-hidden="true"
                className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#F2A93B] ring-2 ring-[var(--bg-dark-card)]"
              />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-[17px] font-medium tracking-[-0.02em] text-[#F1F3EE]">
                {BUSINESS.name}
              </span>
              <span className="text-[11px] font-medium text-[#A8B3AB]">Owner Admin</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close sidebar menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-[#A8B3AB] hover:bg-white/10 hover:text-white lg:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5FBF8A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Navigation links */}
        <nav aria-label="Dashboard sections" className="space-y-1 px-3 py-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveNav(item.id);
                  setMobileMenuOpen(false);
                }}
                className={
                  active
                    ? 'flex w-full items-center justify-between rounded-[10px] bg-[#1D3227] px-3.5 py-2.5 text-[14px] font-medium text-[#5FBF8A] ring-1 ring-[#5FBF8A]/25 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5FBF8A]'
                    : 'flex w-full items-center justify-between rounded-[10px] px-3.5 py-2.5 text-[14px] font-medium text-[#A8B3AB] hover:bg-white/5 hover:text-[#F1F3EE] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5FBF8A]'
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden={true} />
                  <span>{item.label}</span>
                </span>
                {typeof item.badge === 'number' ? (
                  <span
                    className={
                      active
                        ? 'rounded-full bg-[#F2A93B] px-2 py-0.5 text-[11px] font-semibold text-[#1C241F]'
                        : 'rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-medium text-[#F1F3EE]'
                    }
                  >
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom sidebar actions */}
      <div className="space-y-2 border-t border-white/10 p-3">
        <Link
          href="/"
          className="flex w-full items-center gap-3 rounded-[10px] px-3.5 py-2.5 text-[14px] font-medium text-[#A8B3AB] no-underline hover:bg-white/5 hover:text-[#F1F3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5FBF8A]"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Back to website</span>
        </Link>

        {session ? (
          <div className="rounded-[12px] bg-white/5 p-3">
            <p className="truncate text-[12px] font-medium text-[#F1F3EE]">
              {session.user.email}
            </p>
            <p className="text-[11px] text-[#A8B3AB]">Supabase Owner</p>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-[8px] border border-white/15 px-3 py-1.5 text-[12px] font-medium text-[#F1F3EE] hover:bg-white/10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5FBF8A]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign out</span>
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );

  // Supabase Auth Gate (when env vars aren't set OR user is signed out)
  if (!authReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg-canvas)] text-[15px] text-[var(--text-muted)]">
        Loading dashboard…
      </div>
    );
  }

  if (!supabaseConfigured || !session) {
    return (
      <div className="flex min-h-screen flex-col lg:flex-row bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        {/* Left dark green branding sidebar even on sign-in / setup */}
        <aside className="flex flex-col justify-between bg-[var(--bg-dark-card)] p-8 text-[#F1F3EE] lg:w-[340px] lg:shrink-0 lg:p-10">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 no-underline">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#1F6B45] font-display text-[18px] font-semibold text-white">
                R
                <span
                  aria-hidden="true"
                  className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#F2A93B] ring-2 ring-[var(--bg-dark-card)]"
                />
              </span>
              <span className="font-display text-[20px] font-medium text-[#F1F3EE]">
                {BUSINESS.name}
              </span>
            </Link>
            <h1 className="mt-10 font-display text-[30px] font-medium leading-[1.12] tracking-[-0.03em] text-[#F1F3EE]">
              Owner dashboard powered by Supabase.
            </h1>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#A8B3AB]">
              Manage custom quotes, contact messages, call consent records, and webhook settings in
              one place.
            </p>
          </div>
          <div className="mt-8 border-t border-white/10 pt-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[#5FBF8A] no-underline hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to Ripeyield site</span>
            </Link>
          </div>
        </aside>

        {/* Right sign-in or setup instructions panel */}
        <div className="flex flex-1 items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-[520px] rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 sm:p-9 shadow-[var(--shadow-card)]">
            {!supabaseConfigured ? (
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                    <Settings className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-display text-[24px] font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                      Connect your Supabase project
                    </h2>
                    <p className="text-[14px] text-[var(--text-muted)]">
                      3 quick steps to turn on your dashboard
                    </p>
                  </div>
                </div>

                <ol className="space-y-3 text-[14px] leading-[1.6] text-[var(--text-secondary)] list-decimal pl-5">
                  <li>
                    In your Supabase project, open <strong>SQL Editor</strong> and run the file{' '}
                    <code className="rounded bg-[var(--bg-canvas)] px-1.5 py-0.5 text-[13px] text-[var(--text-primary)]">
                      supabase/schema.sql
                    </code>
                    .
                  </li>
                  <li>
                    In <strong>Authentication → Users</strong>, create your owner login email and
                    password (matching{' '}
                    <code className="text-[13px] text-[var(--text-primary)]">jidemure@gmail.com</code>{' '}
                    or <code className="text-[13px] text-[var(--text-primary)]">me@ripeyield.com</code>
                    , or set <code className="text-[13px]">OWNER_ADMIN_EMAILS</code>).
                  </li>
                  <li>
                    Add these keys from <strong>Supabase → Settings → API Keys</strong> to your
                    environment variables and restart:
                    <ul className="mt-2 space-y-1 font-mono text-[12px] text-[var(--text-primary)] list-disc pl-4">
                      <li>NEXT_PUBLIC_SUPABASE_URL</li>
                      <li>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</li>
                      <li>SUPABASE_SECRET_KEY</li>
                    </ul>
                  </li>
                </ol>

                <div className="rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 text-[13px] text-[var(--text-muted)]">
                  Your built-in webhook endpoint URL is{' '}
                  <code className="break-all text-[var(--text-primary)]">{webhookUrl}</code>.
                </div>
              </div>
            ) : (
              <form onSubmit={handleSignIn} className="space-y-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-display text-[24px] font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                      Sign in to {BUSINESS.name}
                    </h2>
                    <p className="text-[14px] text-[var(--text-muted)]">
                      Supabase owner account required
                    </p>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="admin-email"
                    className="mb-1.5 block text-[13px] font-medium text-[var(--text-primary)]"
                  >
                    Email address
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder={BUSINESS.email}
                    className="h-[46px] w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 text-[15px] text-[var(--text-primary)] focus:border-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="admin-password"
                    className="mb-1.5 block text-[13px] font-medium text-[var(--text-primary)]"
                  >
                    Password
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="h-[46px] w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 text-[15px] text-[var(--text-primary)] focus:border-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/40"
                  />
                </div>

                {errorMsg ? (
                  <p
                    role="alert"
                    className="rounded-[10px] border border-red-300 bg-red-50 px-3.5 py-2.5 text-[14px] text-red-900 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
                  >
                    {errorMsg}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={signingIn}
                  className="h-[46px] w-full rounded-[10px] bg-[var(--color-primary)] text-[15px] font-medium text-[var(--color-primary-fg)] hover:bg-[var(--color-primary-hover)] disabled:opacity-60 transition-colors active:scale-[0.985] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-surface)]"
                >
                  {signingIn ? 'Signing in…' : 'Sign in'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Desktop fixed dark green sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:block lg:w-[260px] lg:border-r lg:border-white/10">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileMenuOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label="Close navigation backdrop"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/55"
          />
          <aside className="relative z-10 h-full w-[270px] max-w-[82vw] shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      ) : null}

      {/* Main content area */}
      <div className="flex min-h-screen flex-1 flex-col lg:pl-[260px]">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 px-4 py-3.5 backdrop-blur-sm sm:px-7">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open sidebar navigation"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--border-hairline)] text-[var(--text-primary)] lg:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
            <h1 className="truncate font-display text-[20px] sm:text-[24px] font-medium tracking-[-0.025em] text-[var(--text-primary)]">
              {sectionTitle[activeNav]}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => void loadSubmissions()}
              className="inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => void handleDownloadCsv()}
              className="inline-flex h-9 items-center gap-1.5 rounded-[10px] bg-[var(--color-primary)] px-3 text-[13px] font-medium text-[var(--color-primary-fg)] hover:bg-[var(--color-primary-hover)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-surface)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Export CSV</span>
            </button>
          </div>
        </header>

        {/* Active Section Body */}
        <main className="flex-1 p-4 sm:p-7">
          <div className="mx-auto max-w-[1160px] space-y-6">
            {errorMsg ? (
              <p
                role="alert"
                className="rounded-[12px] border border-red-300 bg-red-50 px-4 py-3 text-[14px] text-red-900 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
              >
                {errorMsg}
              </p>
            ) : null}

            {/* OVERVIEW */}
            {activeNav === 'overview' ? (
              <>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <div className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
                    <p className="text-[13px] font-medium text-[var(--text-muted)]">
                      Active quote pipeline
                    </p>
                    <p className="mt-2 font-display text-[30px] font-medium leading-none tracking-[-0.03em] text-[var(--text-primary)]">
                      {formatUsd(metrics.totalPipeline)}
                    </p>
                    <p className="mt-1.5 text-[12px] text-[var(--text-muted)]">
                      Excludes closed quotes
                    </p>
                  </div>
                  <div className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
                    <p className="text-[13px] font-medium text-[var(--text-muted)]">
                      New quote requests
                    </p>
                    <p className="mt-2 font-display text-[30px] font-medium leading-none tracking-[-0.03em] text-[var(--color-primary)]">
                      {metrics.newQuotes}
                    </p>
                    <p className="mt-1.5 text-[12px] text-[var(--text-muted)]">
                      {metrics.quotesCount} total quotes
                    </p>
                  </div>
                  <div className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
                    <p className="text-[13px] font-medium text-[var(--text-muted)]">
                      Call consent granted
                    </p>
                    <p className="mt-2 font-display text-[30px] font-medium leading-none tracking-[-0.03em] text-[var(--text-primary)]">
                      {metrics.consented}
                    </p>
                    <p className="mt-1.5 text-[12px] text-[var(--text-muted)]">
                      Explicit opt-ins recorded
                    </p>
                  </div>
                  <div className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
                    <p className="text-[13px] font-medium text-[var(--text-muted)]">
                      Contact messages
                    </p>
                    <p className="mt-2 font-display text-[30px] font-medium leading-none tracking-[-0.03em] text-[var(--text-primary)]">
                      {metrics.messagesCount}
                    </p>
                    <p className="mt-1.5 text-[12px] text-[var(--text-muted)]">
                      {metrics.total} total submissions
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                  {/* Recent activity */}
                  <div className="lg:col-span-8 rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <h2 className="font-display text-[19px] font-medium text-[var(--text-primary)]">
                        Recent submissions
                      </h2>
                      <button
                        type="button"
                        onClick={() => setActiveNav('quotes')}
                        className="text-[13px] font-medium text-[var(--color-primary)] hover:underline cursor-pointer"
                      >
                        View all quotes
                      </button>
                    </div>

                    {submissions.length === 0 ? (
                      <p className="py-8 text-center text-[14px] text-[var(--text-muted)]">
                        No submissions yet. Send a test quote or message from your homepage to see
                        it here.
                      </p>
                    ) : (
                      <div className="divide-y divide-[var(--border-hairline)]">
                        {submissions.slice(0, 6).map((item) => (
                          <div
                            key={item.referenceId}
                            className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-medium text-[14px] text-[var(--text-primary)]">
                                  {item.contact.name}
                                </span>
                                <span className="font-mono text-[12px] text-[var(--text-muted)]">
                                  {item.referenceId}
                                </span>
                                <span
                                  className={`rounded-full px-2 py-0.5 text-[11px] font-medium capitalize ${STATUS_STYLES[item.status]}`}
                                >
                                  {item.status}
                                </span>
                              </div>
                              <p className="truncate text-[13px] text-[var(--text-muted)]">
                                {item.kind === 'quote'
                                  ? `${item.service.name} · ${formatUsd(item.total)} USD`
                                  : item.contact.message}
                              </p>
                            </div>
                            <span className="shrink-0 text-[12px] text-[var(--text-muted)]">
                              {formatDate(item.submittedAt)}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Service breakdown */}
                  <div className="lg:col-span-4 rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6">
                    <h2 className="mb-4 font-display text-[19px] font-medium text-[var(--text-primary)]">
                      Quotes by service
                    </h2>
                    {metrics.serviceBreakdown.length === 0 ? (
                      <p className="py-6 text-[14px] text-[var(--text-muted)]">
                        Service totals will appear once your first quote arrives.
                      </p>
                    ) : (
                      <div className="space-y-3.5">
                        {metrics.serviceBreakdown.map(([serviceName, stats]) => (
                          <div key={serviceName} className="space-y-1">
                            <div className="flex items-center justify-between gap-2 text-[13px]">
                              <span className="truncate font-medium text-[var(--text-primary)]">
                                {serviceName}
                              </span>
                              <span className="shrink-0 text-[var(--text-secondary)]">
                                {formatUsd(stats.total)}
                              </span>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-canvas)]">
                              <div
                                className="h-full rounded-full bg-[var(--color-primary)]"
                                style={{
                                  width: `${Math.max(
                                    10,
                                    metrics.totalPipeline > 0
                                      ? Math.round((stats.total / metrics.totalPipeline) * 100)
                                      : 10
                                  )}%`,
                                }}
                              />
                            </div>
                            <p className="text-[11px] text-[var(--text-muted)]">
                              {stats.count} {stats.count === 1 ? 'quote' : 'quotes'}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </>
            ) : null}

            {/* QUOTES */}
            {activeNav === 'quotes' ? (
              <div className="space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative flex-1 sm:max-w-[360px]">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search name, business, email, ref…"
                      className="h-[42px] w-full rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] pl-9 pr-3 text-[14px] text-[var(--text-primary)] focus:border-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/40"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(['all', 'new', 'contacted', 'booked', 'closed'] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setStatusFilter(s)}
                        className={
                          statusFilter === s
                            ? 'rounded-[8px] bg-[var(--color-primary)] px-3 py-1.5 text-[13px] font-medium capitalize text-[var(--color-primary-fg)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]'
                            : 'rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-[13px] font-medium capitalize text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]'
                        }
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredQuotes.length === 0 ? (
                  <div className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-10 text-center text-[15px] text-[var(--text-muted)]">
                    No matching quotes found.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredQuotes.map((q) => (
                      <article
                        key={q.referenceId}
                        className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6"
                      >
                        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                          <div className="min-w-0 flex-1 space-y-3">
                            <div className="flex flex-wrap items-center gap-2 text-[13px]">
                              <span className="font-mono font-semibold text-[var(--text-primary)]">
                                {q.referenceId}
                              </span>
                              <span className="font-semibold text-[var(--color-primary)]">
                                {formatUsd(q.total)} {q.currency}
                              </span>
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-[12px] font-medium capitalize ${STATUS_STYLES[q.status]}`}
                              >
                                {q.status}
                              </span>
                              <span
                                className={
                                  q.consent.automatedCallAndTexts
                                    ? 'rounded-full bg-[#1D3227] px-2.5 py-0.5 text-[12px] font-medium text-[#5FBF8A]'
                                    : 'rounded-full border border-[var(--border-hairline)] px-2.5 py-0.5 text-[12px] text-[var(--text-muted)]'
                                }
                              >
                                Call consent: {q.consent.automatedCallAndTexts ? 'Yes' : 'No'}
                              </span>
                              <span className="text-[var(--text-muted)]">
                                {formatDate(q.submittedAt)}
                              </span>
                            </div>

                            <div>
                              <h3 className="font-display text-[20px] font-medium text-[var(--text-primary)]">
                                {q.contact.name}{' '}
                                <span className="font-sans text-[15px] font-normal text-[var(--text-muted)]">
                                  · {q.contact.businessName}
                                </span>
                              </h3>
                              <div className="mt-1 flex flex-wrap items-center gap-4 text-[14px] text-[var(--text-secondary)]">
                                <a
                                  href={`mailto:${q.contact.email}`}
                                  className="inline-flex items-center gap-1.5 hover:text-[var(--color-primary)] underline underline-offset-4"
                                >
                                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>{q.contact.email}</span>
                                </a>
                                <a
                                  href={`tel:${q.contact.phone}`}
                                  className="inline-flex items-center gap-1.5 hover:text-[var(--color-primary)]"
                                >
                                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>{q.contact.phone}</span>
                                </a>
                              </div>
                            </div>

                            <div className="rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                              <p className="text-[13px] font-medium text-[var(--text-primary)]">
                                {q.service.name} · {q.projectType.label}
                              </p>
                              <ul className="mt-2 divide-y divide-[var(--border-hairline)] list-none p-0 m-0">
                                {q.items.map((line) => (
                                  <li
                                    key={line.id}
                                    className="flex items-center justify-between gap-4 py-1.5 text-[14px]"
                                  >
                                    <span className="text-[var(--text-secondary)]">
                                      {line.label}
                                    </span>
                                    <span className="font-medium text-[var(--text-primary)]">
                                      {formatUsd(line.price)}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                              {q.contact.notes ? (
                                <p className="mt-3 border-t border-[var(--border-hairline)] pt-2.5 text-[14px] text-[var(--text-secondary)]">
                                  <span className="font-medium text-[var(--text-primary)]">
                                    Notes:{' '}
                                  </span>
                                  {q.contact.notes}
                                </p>
                              ) : null}
                            </div>
                          </div>

                          <div className="flex shrink-0 flex-row items-center gap-2 lg:w-[155px] lg:flex-col lg:items-stretch">
                            <label className="sr-only" htmlFor={`status-${q.referenceId}`}>
                              Status for {q.referenceId}
                            </label>
                            <select
                              id={`status-${q.referenceId}`}
                              value={q.status}
                              onChange={(e) =>
                                void handleStatusChange(q.referenceId, e.target.value as StatusValue)
                              }
                              className="h-[38px] rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-[13px] font-medium text-[var(--text-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                            >
                              {STATUS_OPTIONS.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                  {opt.label}
                                </option>
                              ))}
                            </select>

                            {confirmDeleteRef === q.referenceId ? (
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => void handleDelete(q.referenceId)}
                                  className="h-[36px] flex-1 rounded-[8px] bg-red-700 px-2.5 text-[12px] font-medium text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteRef(null)}
                                  className="h-[36px] rounded-[8px] border border-[var(--border-hairline)] px-2 text-[12px] text-[var(--text-secondary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteRef(q.referenceId)}
                                className="inline-flex h-[36px] items-center justify-center gap-1.5 rounded-[10px] border border-[var(--border-hairline)] px-3 text-[13px] font-medium text-[var(--text-muted)] hover:border-red-300 hover:text-red-700 dark:hover:text-red-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Delete</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            ) : null}

            {/* MESSAGES */}
            {activeNav === 'messages' ? (
              <div className="space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative flex-1 sm:max-w-[360px]">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search messages…"
                      className="h-[42px] w-full rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] pl-9 pr-3 text-[14px] text-[var(--text-primary)] focus:border-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/40"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(['all', 'new', 'contacted', 'booked', 'closed'] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setStatusFilter(s)}
                        className={
                          statusFilter === s
                            ? 'rounded-[8px] bg-[var(--color-primary)] px-3 py-1.5 text-[13px] font-medium capitalize text-[var(--color-primary-fg)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]'
                            : 'rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-[13px] font-medium capitalize text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]'
                        }
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredMessages.length === 0 ? (
                  <div className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-10 text-center text-[15px] text-[var(--text-muted)]">
                    No matching contact messages yet.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredMessages.map((m) => (
                      <article
                        key={m.referenceId}
                        className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6"
                      >
                        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                          <div className="min-w-0 flex-1 space-y-2.5">
                            <div className="flex flex-wrap items-center gap-2 text-[13px]">
                              <span className="font-mono font-semibold text-[var(--text-primary)]">
                                {m.referenceId}
                              </span>
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-[12px] font-medium capitalize ${STATUS_STYLES[m.status]}`}
                              >
                                {m.status}
                              </span>
                              <span className="text-[var(--text-muted)]">
                                {formatDate(m.submittedAt)}
                              </span>
                            </div>

                            <h3 className="font-display text-[20px] font-medium text-[var(--text-primary)]">
                              {m.contact.name}
                              {m.contact.businessName ? (
                                <span className="font-sans text-[15px] font-normal text-[var(--text-muted)]">
                                  {' '}
                                  · {m.contact.businessName}
                                </span>
                              ) : null}
                            </h3>
                            <a
                              href={`mailto:${m.contact.email}`}
                              className="inline-flex items-center gap-1.5 text-[14px] text-[var(--text-secondary)] hover:text-[var(--color-primary)] underline underline-offset-4"
                            >
                              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{m.contact.email}</span>
                            </a>
                            <p className="whitespace-pre-wrap rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 text-[14px] leading-[1.6] text-[var(--text-primary)]">
                              {m.contact.message}
                            </p>
                          </div>

                          <div className="flex shrink-0 flex-row items-center gap-2 lg:w-[155px] lg:flex-col lg:items-stretch">
                            <label className="sr-only" htmlFor={`status-${m.referenceId}`}>
                              Status for {m.referenceId}
                            </label>
                            <select
                              id={`status-${m.referenceId}`}
                              value={m.status}
                              onChange={(e) =>
                                void handleStatusChange(m.referenceId, e.target.value as StatusValue)
                              }
                              className="h-[38px] rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-[13px] font-medium text-[var(--text-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                            >
                              {STATUS_OPTIONS.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                  {opt.label}
                                </option>
                              ))}
                            </select>
                            {confirmDeleteRef === m.referenceId ? (
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => void handleDelete(m.referenceId)}
                                  className="h-[36px] flex-1 rounded-[8px] bg-red-700 px-2.5 text-[12px] font-medium text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteRef(null)}
                                  className="h-[36px] rounded-[8px] border border-[var(--border-hairline)] px-2 text-[12px] text-[var(--text-secondary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteRef(m.referenceId)}
                                className="inline-flex h-[36px] items-center justify-center gap-1.5 rounded-[10px] border border-[var(--border-hairline)] px-3 text-[13px] font-medium text-[var(--text-muted)] hover:border-red-300 hover:text-red-700 dark:hover:text-red-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Delete</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            ) : null}

            {/* CALL CONSENT LOG */}
            {activeNav === 'consent' ? (
              <div className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6">
                <p className="mb-4 text-[14px] text-[var(--text-secondary)]">
                  Only place automated or AI-voice calls and texts to leads listed here. Each one
                  explicitly ticked the optional consent checkbox on the quote form.
                </p>

                {consentedQuotes.length === 0 ? (
                  <p className="py-8 text-center text-[15px] text-[var(--text-muted)]">
                    No call/SMS consent opt-ins recorded yet.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-[14px]">
                      <thead>
                        <tr className="border-b border-[var(--border-hairline)] text-[12px] font-medium text-[var(--text-muted)]">
                          <th className="py-2.5 pr-4">Reference</th>
                          <th className="py-2.5 pr-4">Lead</th>
                          <th className="py-2.5 pr-4">Phone</th>
                          <th className="py-2.5 pr-4">Quote</th>
                          <th className="py-2.5">Consent recorded</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border-hairline)]">
                        {consentedQuotes.map((q) => (
                          <tr key={q.referenceId}>
                            <td className="py-3 pr-4 font-mono text-[13px] font-medium">
                              {q.referenceId}
                            </td>
                            <td className="py-3 pr-4">
                              <span className="font-medium text-[var(--text-primary)]">
                                {q.contact.name}
                              </span>
                              <br />
                              <span className="text-[12px] text-[var(--text-muted)]">
                                {q.contact.businessName}
                              </span>
                            </td>
                            <td className="py-3 pr-4">
                              <a
                                href={`tel:${q.contact.phone}`}
                                className="text-[var(--color-primary)] hover:underline"
                              >
                                {q.contact.phone}
                              </a>
                            </td>
                            <td className="py-3 pr-4">
                              {q.service.name} ({formatUsd(q.total)})
                            </td>
                            <td className="py-3 text-[13px] text-[var(--text-muted)]">
                              {formatDate(q.consent.recordedAt)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ) : null}

            {/* WEBHOOK & SETUP */}
            {activeNav === 'settings' ? (
              <div className="space-y-4">
                <div className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                      <Webhook className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h2 className="font-display text-[20px] font-medium text-[var(--text-primary)]">
                        Your built-in webhook URL
                      </h2>
                      <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
                        Every quote and contact message saves straight to your Supabase database. If
                        you also want to post events from another app into this dashboard, send a{' '}
                        <code>POST</code> JSON request with header <code>X-Webhook-Secret</code>:
                      </p>
                      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                        <code className="flex-1 break-all rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-[13px] text-[var(--text-primary)]">
                          {webhookUrl}
                        </code>
                        <button
                          type="button"
                          onClick={() => void copyText(webhookUrl, 'webhook')}
                          className="inline-flex h-[40px] shrink-0 items-center justify-center gap-2 rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                        >
                          {copiedKey === 'webhook' ? (
                            <>
                              <Check className="h-4 w-4" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" aria-hidden="true" />
                              <span>Copy URL</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6">
                  <h2 className="font-display text-[20px] font-medium text-[var(--text-primary)]">
                    Supabase setup summary
                  </h2>
                  <ul className="mt-3 space-y-2 text-[14px] leading-[1.6] text-[var(--text-secondary)] list-disc pl-5">
                    <li>
                      SQL schema file:{' '}
                      <code className="text-[13px] text-[var(--text-primary)]">
                        supabase/schema.sql
                      </code>{' '}
                      (creates <code>quote_submissions</code>, <code>contact_messages</code>, and
                      enables Row Level Security).
                    </li>
                    <li>
                      Required environment variables:{' '}
                      <code>NEXT_PUBLIC_SUPABASE_URL</code>,{' '}
                      <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code>,{' '}
                      <code>SUPABASE_SECRET_KEY</code> (server-only).
                    </li>
                    <li>
                      Optional email alerts: add <code>RESEND_API_KEY</code> and{' '}
                      <code>RESEND_FROM_EMAIL</code> (and optionally{' '}
                      <code>OWNER_NOTIFY_EMAIL</code>).
                    </li>
                    <li>
                      Owner allowlist: set <code>OWNER_ADMIN_EMAILS</code> (comma-separated) to
                      control who can sign in to this dashboard.
                    </li>
                  </ul>
                </div>
              </div>
            ) : null}
          </div>
        </main>
      </div>
    </div>
  );
}
