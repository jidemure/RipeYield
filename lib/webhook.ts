import { isIP } from 'node:net';

function isPrivateOrLocalHostname(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (
    lower === 'localhost' ||
    lower === '0.0.0.0' ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal')
  ) {
    return true;
  }

  const ipVersion = isIP(lower);
  if (ipVersion === 4) {
    const parts = lower.split('.').map(Number);
    const [a, b] = parts;
    if (
      a === 10 ||
      a === 127 ||
      a === 0 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168)
    ) {
      return true;
    }
  } else if (ipVersion === 6) {
    if (
      lower === '::1' ||
      lower.startsWith('fe80:') ||
      lower.startsWith('fc') ||
      lower.startsWith('fd')
    ) {
      return true;
    }
  }

  return false;
}

export function getConfiguredWebhookUrl(): string | null {
  const raw = process.env.QUOTE_WEBHOOK_URL?.trim();
  if (!raw) return null;

  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    if (isPrivateOrLocalHostname(parsed.hostname)) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export async function sendWebhookPayload(
  payload: Record<string, unknown>
): Promise<{ connected: boolean; delivered: boolean }> {
  const webhookUrl = getConfiguredWebhookUrl();
  if (!webhookUrl) {
    return { connected: false, delivered: false };
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  const secret = process.env.QUOTE_WEBHOOK_SECRET?.trim();
  if (secret) {
    headers['X-Webhook-Secret'] = secret;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    return { connected: true, delivered: res.ok };
  } catch {
    return { connected: true, delivered: false };
  } finally {
    clearTimeout(timeout);
  }
}
