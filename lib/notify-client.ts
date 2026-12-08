import { PROFILE } from './portfolio-data';

/**
 * Client-side fallback email forwarder when server SMTP / Resend keys are not set.
 * Posts structured booking/brief details directly to FormSubmit for delivery to PROFILE.email.
 */
export async function dispatchEmailFallbackIfNeeded(
  serverEmailSent: boolean | undefined,
  subject: string,
  fields: Record<string, string>
): Promise<boolean> {
  if (serverEmailSent) return true;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(PROFILE.email)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...fields,
        _subject: subject,
        _template: 'table',
        ...(fields.Email ? { _replyto: fields.Email } : {}),
      }),
      signal: controller.signal,
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
