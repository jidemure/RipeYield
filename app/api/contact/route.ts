import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { sendContactEmail } from '@/lib/email-notify';
import { BUSINESS } from '@/lib/ripeyield-data';
import { insertContactMessage, isSupabaseServerConfigured } from '@/lib/supabase-server';
import { sendWebhookPayload } from '@/lib/webhook';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 });
  }

  const name = cleanString(body.name, 120);
  const businessName = cleanString(body.businessName, 160);
  const email = cleanString(body.email, 180).toLowerCase();
  const message = cleanString(body.message, 2500);

  if (!name) {
    return NextResponse.json({ ok: false, error: 'Please enter your name.' }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: 'Please enter a valid email address.' }, { status: 400 });
  }
  if (message.length < 10) {
    return NextResponse.json(
      { ok: false, error: 'Please add a short note about what you need (at least 10 characters).' },
      { status: 400 }
    );
  }

  const now = new Date();
  const submittedAt = now.toISOString();
  const referenceId = `MSG-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

  try {
    const [webhookStatus, emailStatus] = await Promise.all([
      sendWebhookPayload({
        event: 'ripeyield.contact_message',
        referenceId,
        submittedAt,
        ownerEmail: BUSINESS.email,
        contact: { name, businessName, email, message },
      }),
      sendContactEmail({
        referenceId,
        contactName: name,
        businessName,
        contactEmail: email,
        message,
      }),
    ]);

    let savedToDatabase = false;
    if (isSupabaseServerConfigured()) {
      await insertContactMessage({
        referenceId,
        contactName: name,
        businessName,
        contactEmail: email,
        message,
        source: 'direct',
        webhookDelivered: webhookStatus.connected && webhookStatus.delivered,
        ownerEmailSent: emailStatus.ownerEmailSent,
        submittedAt: now,
      });
      savedToDatabase = true;
    }

    return NextResponse.json({
      ok: true,
      referenceId,
      savedToDatabase,
      emailSent: emailStatus.ownerEmailSent,
      webhookConnected: webhookStatus.connected && webhookStatus.delivered,
    });
  } catch (error: unknown) {
    console.error('Failed to process contact submission:', error);
    const errMessage =
      error instanceof Error
        ? error.message
        : `Could not save message right now. Please email ${BUSINESS.email} directly.`;
    return NextResponse.json({ ok: false, error: errMessage }, { status: 500 });
  }
}
