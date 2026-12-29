/**
 * Sanitizes external or local resource URLs to prevent javascript:, vbscript:, or data:text/html injection.
 */
export function sanitizeSafeUrl(raw: string | undefined | null): string {
  const val = (raw || '').trim();
  if (!val) return '';
  if (val.startsWith('/') && !val.startsWith('//')) {
    return val;
  }
  try {
    const parsed = new URL(val);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return '';
  }
  return '';
}

/**
 * Strips angle brackets and control characters from plain-text inputs.
 */
export function sanitizePlainText(raw: string | undefined | null, maxLen = 500): string {
  return (raw || '')
    .replace(/[<>]/g, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
    .trim()
    .slice(0, maxLen);
}
