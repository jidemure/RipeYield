import crypto from 'node:crypto';

function getConfiguredSecret(): string | null {
  const secret = process.env['QUOTE_WEBHOOK_SECRET']?.trim();
  if (!secret || secret.length < 8) return null;
  return secret;
}

export function isWebhookSecretConfigured(): boolean {
  return getConfiguredSecret() !== null;
}

function sha256(value: string): Buffer {
  return crypto.createHash('sha256').update(value, 'utf8').digest();
}

export function verifyWebhookSecret(candidate: string | null | undefined): boolean {
  const expected = getConfiguredSecret();
  if (!expected || !candidate) return false;
  return crypto.timingSafeEqual(sha256(expected), sha256(candidate.trim()));
}
