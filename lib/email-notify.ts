import { BUSINESS, formatUsd } from './ripeyield-data';

export interface QuoteEmailInput {
  referenceId: string;
  currency: string;
  serviceName: string;
  projectTypeLabel: string;
  items: { label: string; price: number }[];
  totalUsd: number;
  contactName: string;
  businessName: string;
  contactEmail: string;
  contactPhone: string;
  notes: string;
  callConsent: boolean;
  consentRecordedAt: string;
}

export interface ContactEmailInput {
  referenceId: string;
  contactName: string;
  businessName: string;
  contactEmail: string;
  message: string;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getResendConfig() {
  const apiKey = process.env['RESEND_API_KEY']?.trim();
  const from = process.env['RESEND_FROM_EMAIL']?.trim();
  const ownerTo = process.env['OWNER_NOTIFY_EMAIL']?.trim() || BUSINESS.email;
  if (!apiKey || !from) return null;
  return { apiKey, from, ownerTo };
}

async function sendResendEmail(params: {
  apiKey: string;
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  html: string;
}): Promise<boolean> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${params.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: params.from,
        to: [params.to],
        ...(params.replyTo ? { reply_to: params.replyTo } : {}),
        subject: params.subject,
        html: params.html,
      }),
      signal: controller.signal,
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

export async function sendQuoteEmails(
  input: QuoteEmailInput
): Promise<{ configured: boolean; ownerEmailSent: boolean; clientEmailSent: boolean }> {
  const cfg = getResendConfig();
  if (!cfg) {
    return { configured: false, ownerEmailSent: false, clientEmailSent: false };
  }

  const itemRows = input.items
    .map(
      (item) =>
        `<tr><td style="padding:8px 0;border-bottom:1px solid #e5e2d8;color:#1c241f;">${escapeHtml(item.label)}</td><td style="padding:8px 0;border-bottom:1px solid #e5e2d8;text-align:right;font-weight:600;color:#1c241f;">${escapeHtml(formatUsd(item.price))}</td></tr>`
    )
    .join('');

  const summaryTable = `
    <table style="width:100%;border-collapse:collapse;margin:16px 0;">
      <tbody>
        ${itemRows}
        <tr>
          <td style="padding:12px 0 0;font-weight:700;color:#1c241f;">Estimated Total (${escapeHtml(input.currency)})</td>
          <td style="padding:12px 0 0;text-align:right;font-weight:700;color:#1f6b45;">${escapeHtml(formatUsd(input.totalUsd))}</td>
        </tr>
      </tbody>
    </table>
  `;

  const clientHtml = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#1c241f;line-height:1.55;">
      <h2 style="margin-bottom:8px;color:#1f6b45;">Your Ripeyield quote estimate (${escapeHtml(input.referenceId)})</h2>
      <p>Hi ${escapeHtml(input.contactName)},</p>
      <p>Thanks for requesting custom pricing for <strong>${escapeHtml(input.serviceName)}</strong> (${escapeHtml(input.projectTypeLabel)}). Here is your itemized estimate:</p>
      ${summaryTable}
      <p style="font-size:13px;color:#5c675f;">${escapeHtml(BUSINESS.paymentTerms)}</p>
      <p>Reply to this email anytime if you have questions or want to move forward.</p>
      <p style="margin-top:20px;">${escapeHtml(BUSINESS.owner)}, ${escapeHtml(BUSINESS.name)} (${escapeHtml(BUSINESS.email)})</p>
    </div>
  `;

  const ownerHtml = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#1c241f;line-height:1.55;">
      <h2 style="margin-bottom:8px;color:#1f6b45;">New custom quote: ${escapeHtml(input.referenceId)}</h2>
      <p><strong>Name:</strong> ${escapeHtml(input.contactName)}<br/>
      <strong>Business:</strong> ${escapeHtml(input.businessName)}<br/>
      <strong>Email:</strong> ${escapeHtml(input.contactEmail)}<br/>
      <strong>Phone:</strong> ${escapeHtml(input.contactPhone)}<br/>
      <strong>Service:</strong> ${escapeHtml(input.serviceName)} (${escapeHtml(input.projectTypeLabel)})<br/>
      <strong>Automated call/SMS consent:</strong> ${input.callConsent ? 'YES (recorded)' : 'NO'} (${escapeHtml(input.consentRecordedAt)})</p>
      ${input.notes ? `<p><strong>Notes:</strong> ${escapeHtml(input.notes)}</p>` : ''}
      ${summaryTable}
    </div>
  `;

  const [ownerEmailSent, clientEmailSent] = await Promise.all([
    sendResendEmail({
      apiKey: cfg.apiKey,
      from: cfg.from,
      to: cfg.ownerTo,
      replyTo: input.contactEmail,
      subject: `[Ripeyield] New quote ${input.referenceId} (${formatUsd(input.totalUsd)})`,
      html: ownerHtml,
    }),
    sendResendEmail({
      apiKey: cfg.apiKey,
      from: cfg.from,
      to: input.contactEmail,
      replyTo: BUSINESS.email,
      subject: `Your Ripeyield quote estimate (${input.referenceId})`,
      html: clientHtml,
    }),
  ]);

  return { configured: true, ownerEmailSent, clientEmailSent };
}

export async function sendContactEmail(
  input: ContactEmailInput
): Promise<{ configured: boolean; ownerEmailSent: boolean }> {
  const cfg = getResendConfig();
  if (!cfg) {
    return { configured: false, ownerEmailSent: false };
  }

  const ownerHtml = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#1c241f;line-height:1.55;">
      <h2 style="margin-bottom:8px;color:#1f6b45;">New contact message: ${escapeHtml(input.referenceId)}</h2>
      <p><strong>Name:</strong> ${escapeHtml(input.contactName)}<br/>
      <strong>Business:</strong> ${escapeHtml(input.businessName || 'Not provided')}<br/>
      <strong>Email:</strong> ${escapeHtml(input.contactEmail)}</p>
      <p><strong>Message:</strong><br/>${escapeHtml(input.message).replace(/\n/g, '<br/>')}</p>
    </div>
  `;

  const ownerEmailSent = await sendResendEmail({
    apiKey: cfg.apiKey,
    from: cfg.from,
    to: cfg.ownerTo,
    replyTo: input.contactEmail,
    subject: `[Ripeyield] New message ${input.referenceId} from ${input.contactName}`,
    html: ownerHtml,
  });

  return { configured: true, ownerEmailSent };
}
