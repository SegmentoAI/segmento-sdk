/** Cookie holding the referral code captured from the `?ref=` URL parameter. */
export const REF_COOKIE = "sgm_ref";
/** Cookie marking that the referral impression has already been sent this session. */
export const IMPRESSION_COOKIE = "sgm_impression_sent";
/** Every cookie the Segmento SDK may set. */
export const SEGMENTO_COOKIES = [REF_COOKIE, IMPRESSION_COOKIE] as const;

export function setSessionCookie(name: string, value: string): void {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; SameSite=Lax`;
}

export function getSessionCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : null;
}

export function clearSessionCookie(name: string): void {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
}

/**
 * Removes every cookie set by the Segmento SDK. Safe to call at any time,
 * including before {@link SegmentoClient.init} or outside a browser.
 *
 * Intended as a callback for a consent manager when the visitor declines cookies.
 *
 * @example
 * import { clearSegmentoCookies } from "@segmento/core";
 *
 * consentBanner.onDecline(clearSegmentoCookies);
 */
export function clearSegmentoCookies(): void {
  for (const name of SEGMENTO_COOKIES) {
    clearSessionCookie(name);
  }
}
