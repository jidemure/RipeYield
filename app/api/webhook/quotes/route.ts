import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { isWebhookSecretConfigured, verifyWebhookSecret } from '@/lib/auth-secret';
import { sendContactEmail, sendQuoteEmails } from '@/lib/email-notify';
import { BUSINESS } from '@/lib/ripeyield-data';
import {
  deleteSubmissionByRef,
  insertContactMessage,
  insertQuoteSubmission,
  isOwnerEmail,
  isSupabaseServerConfigured,
  isValidStatus,
  listAllSubmissions,
  submissionsToCsv,
  updateSubmissionStatusByRef,
  verifySupabaseBearerUser,
  type QuoteLineItem,
} from '@/lib/supabase-server';

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function parseDateOrNow(value: unknown): Date {
  if (typeof value === 'string') {
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  return new Date();
}

async function isReadWriteAuthorized(req: NextRequest): Promise<boolean> {
  const headerSecret = req.headers.get('x-webhook-secret');
  if (headerSecret && verifyWebhookSecret(headerSecret)) {
    return true;
  }
  const user = await verifySupabaseBearerUser(req);
  if (user && isOwnerEmail(user.email)) {
    return true;
  }
  return false;
}

export async function POST(req: NextRequest) {
  if (!isSupabaseServerConfigured()) {
    return NextResponse.json(
      { ok: false, error: 'Supabase environment variables are not configured yet.' },
      { status: 503 }
    );
  }

  if (!isWebhookSecretConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          'QUOTE_WEBHOOK_SECRET is not set yet. Add a secret (at least 8 characters) to your server environment variables.',
      },
      { status: 503 }
    );
  }

  const providedSecret = req.headers.get('x-webhook-secret');
  if (!verifyWebhookSecret(providedSecret)) {
    return NextResponse.json({ ok: false, error: 'Unauthorized webhook request.' }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const event = cleanString(body.event, 80);
  const submittedDate = parseDateOrNow(body.submittedAt);
  const contactObj = (body.contact && typeof body.contact === 'object'
    ? body.contact
    : {}) as Record<string, unknown>;

  try {
    if (event === 'ripeyield.custom_quote') {
      const referenceId =
        cleanString(body.referenceId, 40) ||
        `RY-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
      const serviceObj = (body.service && typeof body.service === 'object'
        ? body.service
        : {}) as Record<string, unknown>;
      const typeObj = (body.projectType && typeof body.projectType === 'object'
        ? body.projectType
        : {}) as Record<string, unknown>;
      const consentObj = (body.consent && typeof body.consent === 'object'
        ? body.consent
        : {}) as Record<string, unknown>;

      const rawItems = Array.isArray(body.items) ? body.items : [];
      const items: QuoteLineItem[] = rawItems.slice(0, 50).map((item, idx) => {
        const obj = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
        const priceNum = Number(obj.price);
        return {
          id: cleanString(obj.id, 80) || `item-${idx + 1}`,
          label: cleanString(obj.label, 160) || 'Item',
          price: Number.isFinite(priceNum) && priceNum >= 0 ? Math.round(priceNum) : 0,
          required: obj.required === true,
        };
      });

      const totalUsd = items.reduce((sum, item) => sum + item.price, 0);
      const consentRecordedAt = parseDateOrNow(consentObj.recordedAt ?? body.submittedAt);
      const serviceName = cleanString(serviceObj.name, 140) || 'Service';
      const projectTypeLabel = cleanString(typeObj.label, 140) || 'Standard';
      const contactName = cleanString(contactObj.name, 120);
      const businessName = cleanString(contactObj.businessName, 160);
      const contactEmail = cleanString(contactObj.email, 180).toLowerCase();
      const contactPhone = cleanString(contactObj.phone, 40);
      const notes = cleanString(contactObj.notes, 2000);
      const callConsent = consentObj.automatedCallAndTexts === true;
      const currency = cleanString(body.currency, 8) || BUSINESS.currency;

      const { inserted } = await insertQuoteSubmission({
        referenceId,
        currency,
        serviceId: cleanString(serviceObj.id, 80),
        serviceName,
        projectTypeId: cleanString(typeObj.id, 80),
        projectTypeLabel,
        items,
        totalUsd,
        contactName,
        businessName,
        contactEmail,
        contactPhone,
        notes,
        callConsent,
        consentText: cleanString(consentObj.consentText, 500) || BUSINESS.consentLabel,
        consentRecordedAt,
        source: 'webhook',
        webhookDelivered: true,
        ownerEmailSent: false,
        clientEmailSent: false,
        submittedAt: submittedDate,
      });

      if (inserted && contactEmail) {
        await sendQuoteEmails({
          referenceId,
          currency,
          serviceName,
          projectTypeLabel,
          items,
          totalUsd,
          contactName,
          businessName,
          contactEmail,
          contactPhone,
          notes,
          callConsent,
          consentRecordedAt: consentRecordedAt.toISOString(),
        });
      }

      return NextResponse.json({ ok: true, referenceId, stored: true, deduplicated: !inserted });
    }

    if (event === 'ripeyield.contact_message') {
      const referenceId =
        cleanString(body.referenceId, 40) ||
        `MSG-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
      const contactName = cleanString(contactObj.name, 120);
      const businessName = cleanString(contactObj.businessName, 160);
      const contactEmail = cleanString(contactObj.email, 180).toLowerCase();
      const message = cleanString(contactObj.message, 2500);

      const { inserted } = await insertContactMessage({
        referenceId,
        contactName,
        businessName,
        contactEmail,
        message,
        source: 'webhook',
        webhookDelivered: true,
        ownerEmailSent: false,
        submittedAt: submittedDate,
      });

      if (inserted && contactEmail) {
        await sendContactEmail({
          referenceId,
          contactName,
          businessName,
          contactEmail,
          message,
        });
      }

      return NextResponse.json({ ok: true, referenceId, stored: true, deduplicated: !inserted });
    }

    return NextResponse.json({ ok: false, error: 'Unsupported event type.' }, { status: 400 });
  } catch (error: unknown) {
    console.error('Webhook POST failed:', error);
    return NextResponse.json({ ok: false, error: 'Database error.' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  if (!isSupabaseServerConfigured()) {
    return NextResponse.json({ ok: false, error: 'Supabase not configured.' }, { status: 503 });
  }
  if (!(await isReadWriteAuthorized(req))) {
    return NextResponse.json({ ok: false, error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const submissions = await listAllSubmissions();
    const format = new URL(req.url).searchParams.get('format');
    if (format === 'csv') {
      return new NextResponse(submissionsToCsv(submissions), {
        status: 200,
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': 'attachment; filename="ripeyield-submissions.csv"',
          'Cache-Control': 'no-store',
        },
      });
    }
    return NextResponse.json(
      { ok: true, count: submissions.length, submissions },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error: unknown) {
    console.error('Webhook GET failed:', error);
    return NextResponse.json({ ok: false, error: 'Database error.' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  if (!isSupabaseServerConfigured()) {
    return NextResponse.json({ ok: false, error: 'Supabase not configured.' }, { status: 503 });
  }
  if (!(await isReadWriteAuthorized(req))) {
    return NextResponse.json({ ok: false, error: 'Unauthorized.' }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 });
  }

  const referenceId = cleanString(body.referenceId, 40);
  if (!referenceId || !isValidStatus(body.status)) {
    return NextResponse.json({ ok: false, error: 'Invalid referenceId or status.' }, { status: 400 });
  }

  try {
    const updated = await updateSubmissionStatusByRef(referenceId, body.status);
    if (!updated) {
      return NextResponse.json({ ok: false, error: 'Submission not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true, referenceId, status: body.status });
  } catch (error: unknown) {
    console.error('Webhook PATCH failed:', error);
    return NextResponse.json({ ok: false, error: 'Database error.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!isSupabaseServerConfigured()) {
    return NextResponse.json({ ok: false, error: 'Supabase not configured.' }, { status: 503 });
  }
  if (!(await isReadWriteAuthorized(req))) {
    return NextResponse.json({ ok: false, error: 'Unauthorized.' }, { status: 401 });
  }

  const referenceId = cleanString(new URL(req.url).searchParams.get('referenceId'), 40);
  if (!referenceId) {
    return NextResponse.json({ ok: false, error: 'Missing referenceId.' }, { status: 400 });
  }

  try {
    const deleted = await deleteSubmissionByRef(referenceId);
    if (!deleted) {
      return NextResponse.json({ ok: false, error: 'Submission not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true, referenceId });
  } catch (error: unknown) {
    console.error('Webhook DELETE failed:', error);
    return NextResponse.json({ ok: false, error: 'Database error.' }, { status: 500 });
  }
}
