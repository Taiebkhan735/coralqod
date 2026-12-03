import crypto from 'crypto';

const LICENSE_SECRET =
  process.env.LICENSE_SIGNING_SECRET || 'coralqod-dev-license-secret-change-in-prod';

/**
 * Generates a deterministic-format, cryptographically unique Coralqod license key.
 * Example: CQOD-7F9A-3C12-B8E4-91D0
 */
export function generateLicenseKey(appSlug: string, orderId: string): string {
  const entropy = crypto.randomBytes(6).toString('hex').toUpperCase();
  const sig = crypto
    .createHmac('sha256', LICENSE_SECRET)
    .update(`${appSlug}:${orderId}:${entropy}`)
    .digest('hex')
    .toUpperCase()
    .slice(0, 8);

  const combined = `${entropy.slice(0, 4)}-${entropy.slice(4, 8)}-${sig.slice(0, 4)}-${sig.slice(4, 8)}`;
  return `CQOD-${combined}`;
}

/**
 * Creates a short-lived HMAC signed download token for customer builds.
 */
export function createDownloadToken(appSlug: string, licenseKey: string, ttlSeconds = 900): string {
  const expires = Math.floor(Date.now() / 1000) + ttlSeconds;
  const payload = `${appSlug}:${licenseKey}:${expires}`;
  const sig = crypto.createHmac('sha256', LICENSE_SECRET).update(payload).digest('hex');
  return Buffer.from(`${payload}:${sig}`).toString('base64url');
}

export function verifyDownloadToken(
  token: string
): { valid: boolean; appSlug?: string; licenseKey?: string } {
  try {
    const decoded = Buffer.from(token, 'base64url').toString('utf8');
    const parts = decoded.split(':');
    if (parts.length !== 4) return { valid: false };
    const [appSlug, licenseKey, expiresStr, sig] = parts;
    const expires = Number(expiresStr);
    if (!Number.isFinite(expires) || Date.now() / 1000 > expires) {
      return { valid: false };
    }
    const expected = crypto
      .createHmac('sha256', LICENSE_SECRET)
      .update(`${appSlug}:${licenseKey}:${expiresStr}`)
      .digest('hex');
    const valid = crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
    return valid ? { valid: true, appSlug, licenseKey } : { valid: false };
  } catch {
    return { valid: false };
  }
}
