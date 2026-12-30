import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { sendQuoteEmails } from '@/lib/email-notify';
import { BUSINESS, SERVICES_DATA } from '@/lib/ripeyield-data';
import { insertQuoteSubmission, isSupabaseServerConfigured } from '@/lib/supabase-server';
import { sendWebhookPayload } from '@/lib/webhook';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface QuoteRequestBody {
  serviceId?: unknown;
  typeId?: unknown;
  selectedFeatureIds?: unknown;
  name?: unknown;
  businessName?: unknown;
  email?: unknown;
  phone?: unknown;
  notes?: unknown;
  callConsent?: unknown;
}

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export async function POST(req: NextRequest) {
  let body: QuoteRequestBody;
  try {
    body = (await req.json()) as QuoteRequestBody;
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 });
  }

  const serviceId = cleanString(body.serviceId, 80);
  const typeId = cleanString(body.typeId, 80);
  const name = cleanString(body.name, 120);
  const businessName = cleanString(body.businessName, 160);
  const email = cleanString(body.email, 180).toLowerCase();
  const phone = cleanString(body.phone, 40);
  const notes = cleanString(body.notes, 2000);
  const callConsent = body.callConsent === true;

  const service = SERVICES_DATA.find((s) => s.id === serviceId);
  if (!service) {
    return NextResponse.json({ ok: false, error: 'Please select a valid service.' }, { status: 400 });
  }

  const selectedType = service.quoteTypes.find((t) => t.id === typeId);
  if (!selectedType) {
    return NextResponse.json({ ok: false, error: 'Please select a valid project type.' }, { status: 400 });
  }

  if (!name) {
    return NextResponse.json({ ok: false, error: 'Please enter your name.' }, { status: 400 });
  }
  if (!businessName) {
    return NextResponse.json({ ok: false, error: 'Please enter your business name.' }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: 'Please enter a valid email address.' }, { status: 400 });
  }
  if (!phone) {
    return NextResponse.json({ ok: false, error: 'Please enter a phone number.' }, { status: 400 });
  }

  const rawIds = Array.isArray(body.selectedFeatureIds)
    ? body.selectedFeatureIds.filter((v): v is string => typeof v === 'string')
    : [];
  const requestedSet = new Set(rawIds);

  // Enforce required items and prerequisite bundle dependencies strictly on the server
  const validFeatureIds = new Set<string>();
  for (const feature of service.quoteFeatures) {
    if (feature.required || requestedSet.has(feature.id)) {
      validFeatureIds.add(feature.id);
    }
  }

  for (let pass = 0; pass < 3; pass++) {
    for (const feature of service.quoteFeatures) {
      if (
        feature.requiresFeatureId &&
        validFeatureIds.has(feature.id) &&
        !validFeatureIds.has(feature.requiresFeatureId)
      ) {
        validFeatureIds.delete(feature.id);
      }
    }
  }

  const itemizedFeatures = service.quoteFeatures
    .filter((f) => validFeatureIds.has(f.id))
    .map((f) => ({
      id: f.id,
      label: f.label,
      price: f.price,
      required: Boolean(f.required),
    }));

  if (itemizedFeatures.length === 0) {
    return NextResponse.json(
      { ok: false, error: 'Please select at least one feature for your quote.' },
      { status: 400 }
    );
  }

  const total = itemizedFeatures.reduce((sum, item) => sum + item.price, 0);
  const now = new Date();
  const submittedAt = now.toISOString();
  const referenceId = `RY-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

  const webhookPayload = {
    event: 'ripeyield.custom_quote',
    referenceId,
    submittedAt,
    currency: BUSINESS.currency,
    ownerEmail: BUSINESS.email,
    service: { id: service.id, name: service.name },
    projectType: { id: selectedType.id, label: selectedType.label },
    items: itemizedFeatures,
    total,
    contact: { name, businessName, email, phone, notes },
    consent: {
      automatedCallAndTexts: callConsent,
      consentText: BUSINESS.consentLabel,
      recordedAt: submittedAt,
    },
    actions: {
      emailClientItemizedQuote: true,
      sendOwnerCopy: true,
      placeAutomatedCall: callConsent,
    },
  };

  try {
    const [webhookStatus, emailStatus] = await Promise.all([
      sendWebhookPayload(webhookPayload),
      sendQuoteEmails({
        referenceId,
        currency: BUSINESS.currency,
        serviceName: service.name,
        projectTypeLabel: selectedType.label,
        items: itemizedFeatures,
        totalUsd: total,
        contactName: name,
        businessName,
        contactEmail: email,
        contactPhone: phone,
        notes,
        callConsent,
        consentRecordedAt: submittedAt,
      }),
    ]);

    let savedToDatabase = false;
    if (isSupabaseServerConfigured()) {
      await insertQuoteSubmission({
        referenceId,
        currency: BUSINESS.currency,
        serviceId: service.id,
        serviceName: service.name,
        projectTypeId: selectedType.id,
        projectTypeLabel: selectedType.label,
        items: itemizedFeatures,
        totalUsd: total,
        contactName: name,
        businessName,
        contactEmail: email,
        contactPhone: phone,
        notes,
        callConsent,
        consentText: BUSINESS.consentLabel,
        consentRecordedAt: now,
        source: 'direct',
        webhookDelivered: webhookStatus.connected && webhookStatus.delivered,
        ownerEmailSent: emailStatus.ownerEmailSent,
        clientEmailSent: emailStatus.clientEmailSent,
        submittedAt: now,
      });
      savedToDatabase = true;
    }

    return NextResponse.json({
      ok: true,
      referenceId,
      submittedAt,
      currency: BUSINESS.currency,
      serviceName: service.name,
      typeLabel: selectedType.label,
      items: itemizedFeatures,
      total,
      callConsent,
      savedToDatabase,
      emailSent: emailStatus.clientEmailSent,
      webhookConnected: webhookStatus.connected && webhookStatus.delivered,
    });
  } catch (error: unknown) {
    console.error('Failed to process quote submission:', error);
    const message =
      error instanceof Error
        ? error.message
        : `Could not save quote right now. Please email ${BUSINESS.email} directly.`;
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
