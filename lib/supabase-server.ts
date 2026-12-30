import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';

export type SubmissionStatus = 'new' | 'contacted' | 'booked' | 'closed';

export interface QuoteLineItem {
  id: string;
  label: string;
  price: number;
  required: boolean;
}

export interface UnifiedQuoteRecord {
  kind: 'quote';
  referenceId: string;
  status: SubmissionStatus;
  submittedAt: string;
  currency: string;
  service: { id: string; name: string };
  projectType: { id: string; label: string };
  items: QuoteLineItem[];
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
  webhookDelivered: boolean;
  ownerEmailSent: boolean;
  clientEmailSent: boolean;
}

export interface UnifiedContactRecord {
  kind: 'contact';
  referenceId: string;
  status: SubmissionStatus;
  submittedAt: string;
  contact: {
    name: string;
    businessName: string;
    email: string;
    message: string;
  };
  source: 'direct' | 'webhook';
  webhookDelivered: boolean;
  ownerEmailSent: boolean;
}

export type UnifiedSubmission = UnifiedQuoteRecord | UnifiedContactRecord;

const DEFAULT_OWNER_EMAILS = ['jidemure@gmail.com', 'me@ripeyield.com'];

let adminClient: SupabaseClient | null = null;

function getSupabaseUrl(): string {
  return (
    process.env['NEXT_PUBLIC_SUPABASE_URL']?.trim() ||
    process.env['SUPABASE_URL']?.trim() ||
    ''
  );
}

function getServerSecretKey(): string {
  return (
    process.env['SUPABASE_SECRET_KEY']?.trim() ||
    process.env['SUPABASE_SERVICE_ROLE_KEY']?.trim() ||
    ''
  );
}

export function isSupabaseServerConfigured(): boolean {
  return Boolean(getSupabaseUrl() && getServerSecretKey());
}

export function getSupabaseAdmin(): SupabaseClient {
  if (!isSupabaseServerConfigured()) {
    throw new Error(
      'Supabase is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, and SUPABASE_SECRET_KEY.'
    );
  }
  if (!adminClient) {
    adminClient = createClient(getSupabaseUrl(), getServerSecretKey(), {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }
  return adminClient;
}

export function getAllowedOwnerEmails(): Set<string> {
  const configured = process.env['OWNER_ADMIN_EMAILS']?.trim();
  if (configured) {
    return new Set(
      configured
        .split(',')
        .map((e) => e.trim().toLowerCase())
        .filter(Boolean)
    );
  }
  return new Set(DEFAULT_OWNER_EMAILS);
}

export function isOwnerEmail(email: string | undefined): boolean {
  if (!email) return false;
  return getAllowedOwnerEmails().has(email.toLowerCase());
}

export function isValidStatus(value: unknown): value is SubmissionStatus {
  return value === 'new' || value === 'contacted' || value === 'booked' || value === 'closed';
}

export async function verifySupabaseBearerUser(req: Request): Promise<User | null> {
  if (!isSupabaseServerConfigured()) return null;
  const authHeader = req.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) return null;

  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data.user) return null;
    return data.user;
  } catch (error) {
    console.error('Supabase token verification failed:', error);
    return null;
  }
}

export async function insertQuoteSubmission(input: {
  referenceId: string;
  currency: string;
  serviceId: string;
  serviceName: string;
  projectTypeId: string;
  projectTypeLabel: string;
  items: QuoteLineItem[];
  totalUsd: number;
  contactName: string;
  businessName: string;
  contactEmail: string;
  contactPhone: string;
  notes: string;
  callConsent: boolean;
  consentText: string;
  consentRecordedAt: Date;
  source: 'direct' | 'webhook';
  webhookDelivered: boolean;
  ownerEmailSent: boolean;
  clientEmailSent: boolean;
  submittedAt: Date;
}): Promise<{ inserted: boolean }> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('quote_submissions')
    .upsert(
      {
        reference_id: input.referenceId,
        status: 'new',
        currency: input.currency,
        service_id: input.serviceId,
        service_name: input.serviceName,
        project_type_id: input.projectTypeId,
        project_type_label: input.projectTypeLabel,
        items_json: input.items,
        total_usd: input.totalUsd,
        contact_name: input.contactName,
        business_name: input.businessName,
        contact_email: input.contactEmail,
        contact_phone: input.contactPhone,
        notes: input.notes,
        call_consent: input.callConsent,
        consent_text: input.consentText,
        consent_recorded_at: input.consentRecordedAt.toISOString(),
        source: input.source,
        webhook_delivered: input.webhookDelivered,
        owner_email_sent: input.ownerEmailSent,
        client_email_sent: input.clientEmailSent,
        submitted_at: input.submittedAt.toISOString(),
      },
      { onConflict: 'reference_id', ignoreDuplicates: true }
    )
    .select('id');

  if (error) {
    console.error('Supabase quote insert failed:', error);
    throw new Error('Could not save quote right now. Please try again later.');
  }

  return { inserted: Array.isArray(data) && data.length > 0 };
}

export async function insertContactMessage(input: {
  referenceId: string;
  contactName: string;
  businessName: string;
  contactEmail: string;
  message: string;
  source: 'direct' | 'webhook';
  webhookDelivered: boolean;
  ownerEmailSent: boolean;
  submittedAt: Date;
}): Promise<{ inserted: boolean }> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('contact_messages')
    .upsert(
      {
        reference_id: input.referenceId,
        status: 'new',
        contact_name: input.contactName,
        business_name: input.businessName,
        contact_email: input.contactEmail,
        message: input.message,
        source: input.source,
        webhook_delivered: input.webhookDelivered,
        owner_email_sent: input.ownerEmailSent,
        submitted_at: input.submittedAt.toISOString(),
      },
      { onConflict: 'reference_id', ignoreDuplicates: true }
    )
    .select('id');

  if (error) {
    console.error('Supabase contact insert failed:', error);
    throw new Error('Could not save message right now. Please try again later.');
  }

  return { inserted: Array.isArray(data) && data.length > 0 };
}

interface QuoteRow {
  reference_id: string;
  status: string;
  submitted_at: string;
  currency: string;
  service_id: string;
  service_name: string;
  project_type_id: string;
  project_type_label: string;
  items_json: QuoteLineItem[];
  total_usd: number;
  contact_name: string;
  business_name: string;
  contact_email: string;
  contact_phone: string;
  notes: string;
  call_consent: boolean;
  consent_text: string;
  consent_recorded_at: string;
  source: string;
  webhook_delivered: boolean;
  owner_email_sent: boolean;
  client_email_sent: boolean;
}

interface ContactRow {
  reference_id: string;
  status: string;
  submitted_at: string;
  contact_name: string;
  business_name: string;
  contact_email: string;
  message: string;
  source: string;
  webhook_delivered: boolean;
  owner_email_sent: boolean;
}

export async function listAllSubmissions(limitCount = 200): Promise<UnifiedSubmission[]> {
  const supabase = getSupabaseAdmin();
  const [quotesRes, contactsRes] = await Promise.all([
    supabase
      .from('quote_submissions')
      .select('*')
      .order('submitted_at', { ascending: false })
      .limit(limitCount),
    supabase
      .from('contact_messages')
      .select('*')
      .order('submitted_at', { ascending: false })
      .limit(limitCount),
  ]);

  if (quotesRes.error || contactsRes.error) {
    console.error('Supabase list submissions failed:', quotesRes.error || contactsRes.error);
    throw new Error('Could not load submissions right now. Please try again later.');
  }

  const unifiedQuotes: UnifiedQuoteRecord[] = ((quotesRes.data ?? []) as QuoteRow[]).map((q) => ({
    kind: 'quote',
    referenceId: q.reference_id,
    status: isValidStatus(q.status) ? q.status : 'new',
    submittedAt: q.submitted_at,
    currency: q.currency,
    service: { id: q.service_id, name: q.service_name },
    projectType: { id: q.project_type_id, label: q.project_type_label },
    items: Array.isArray(q.items_json) ? q.items_json : [],
    total: q.total_usd,
    contact: {
      name: q.contact_name,
      businessName: q.business_name,
      email: q.contact_email,
      phone: q.contact_phone,
      notes: q.notes,
    },
    consent: {
      automatedCallAndTexts: Boolean(q.call_consent),
      consentText: q.consent_text,
      recordedAt: q.consent_recorded_at,
    },
    source: q.source === 'webhook' ? 'webhook' : 'direct',
    webhookDelivered: Boolean(q.webhook_delivered),
    ownerEmailSent: Boolean(q.owner_email_sent),
    clientEmailSent: Boolean(q.client_email_sent),
  }));

  const unifiedContacts: UnifiedContactRecord[] = ((contactsRes.data ?? []) as ContactRow[]).map(
    (c) => ({
      kind: 'contact',
      referenceId: c.reference_id,
      status: isValidStatus(c.status) ? c.status : 'new',
      submittedAt: c.submitted_at,
      contact: {
        name: c.contact_name,
        businessName: c.business_name,
        email: c.contact_email,
        message: c.message,
      },
      source: c.source === 'webhook' ? 'webhook' : 'direct',
      webhookDelivered: Boolean(c.webhook_delivered),
      ownerEmailSent: Boolean(c.owner_email_sent),
    })
  );

  return [...unifiedQuotes, ...unifiedContacts].sort((a, b) =>
    b.submittedAt.localeCompare(a.submittedAt)
  );
}

export async function updateSubmissionStatusByRef(
  referenceId: string,
  status: SubmissionStatus
): Promise<boolean> {
  const supabase = getSupabaseAdmin();
  const qRes = await supabase
    .from('quote_submissions')
    .update({ status })
    .eq('reference_id', referenceId)
    .select('id');
  if (qRes.error) {
    console.error('Supabase quote status update failed:', qRes.error);
    throw new Error('Could not update status right now.');
  }
  if (Array.isArray(qRes.data) && qRes.data.length > 0) return true;

  const cRes = await supabase
    .from('contact_messages')
    .update({ status })
    .eq('reference_id', referenceId)
    .select('id');
  if (cRes.error) {
    console.error('Supabase contact status update failed:', cRes.error);
    throw new Error('Could not update status right now.');
  }
  return Array.isArray(cRes.data) && cRes.data.length > 0;
}

export async function deleteSubmissionByRef(referenceId: string): Promise<boolean> {
  const supabase = getSupabaseAdmin();
  const qRes = await supabase
    .from('quote_submissions')
    .delete()
    .eq('reference_id', referenceId)
    .select('id');
  if (qRes.error) {
    console.error('Supabase quote delete failed:', qRes.error);
    throw new Error('Could not delete submission right now.');
  }
  if (Array.isArray(qRes.data) && qRes.data.length > 0) return true;

  const cRes = await supabase
    .from('contact_messages')
    .delete()
    .eq('reference_id', referenceId)
    .select('id');
  if (cRes.error) {
    console.error('Supabase contact delete failed:', cRes.error);
    throw new Error('Could not delete submission right now.');
  }
  return Array.isArray(cRes.data) && cRes.data.length > 0;
}

function escapeCsvCell(value: unknown): string {
  const str = String(value ?? '');
  const neutralized = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export function submissionsToCsv(records: UnifiedSubmission[]): string {
  const headers = [
    'Reference ID',
    'Type',
    'Status',
    'Submitted At',
    'Name',
    'Business',
    'Email',
    'Phone',
    'Service',
    'Project Type',
    'Total USD',
    'Call Consent',
    'Consent Recorded At',
    'Items / Message',
  ];

  const rows = records.map((r) => {
    if (r.kind === 'quote') {
      const itemsText = r.items.map((i) => `${i.label} ($${i.price})`).join('; ');
      const notesPart = r.contact.notes ? ` | Notes: ${r.contact.notes}` : '';
      return [
        r.referenceId,
        'Quote',
        r.status,
        r.submittedAt,
        r.contact.name,
        r.contact.businessName,
        r.contact.email,
        r.contact.phone,
        r.service.name,
        r.projectType.label,
        r.total,
        r.consent.automatedCallAndTexts ? 'YES' : 'NO',
        r.consent.recordedAt,
        itemsText + notesPart,
      ];
    }

    return [
      r.referenceId,
      'Contact',
      r.status,
      r.submittedAt,
      r.contact.name,
      r.contact.businessName,
      r.contact.email,
      '',
      '',
      '',
      '',
      '',
      '',
      r.contact.message,
    ];
  });

  return [headers, ...rows].map((row) => row.map(escapeCsvCell).join(',')).join('\r\n');
}
