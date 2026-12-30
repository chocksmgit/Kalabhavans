/**
 * Blocklist of email domains known to provide disposable/throwaway inboxes —
 * purpose-built for one-time signups, and a favorite of bot and spam form
 * submissions — plus any domain we've directly observed being used by a junk
 * sign-up on this site.
 *
 * "mailchuwee.com" was used by the "excepturi vere" account flagged on
 * 2026-12-20: a Latin-filler placeholder name (the hallmark of an automated
 * test-data generator, not a real person) paired with a domain that doesn't
 * correspond to any real mail provider. That combination is the signature of
 * a scripted sign-up, not a compromised account or a "hacked" site — no data
 * was breached, a bot just submitted the public sign-up form.
 *
 * This list is deliberately NOT exhaustive — a bot that registers a fresh
 * disposable domain we've never seen will still get through. It's one layer
 * of defense alongside the sign-up honeypot (app/signup/page.tsx +
 * app/api/auth/signup/route.ts), not the whole defense.
 */
const DISPOSABLE_EMAIL_DOMAINS = new Set([
  // Observed directly on this site.
  "mailchuwee.com",

  // Well-known disposable/temporary email providers.
  "mailinator.com",
  "guerrillamail.com",
  "guerrillamail.info",
  "guerrillamail.biz",
  "guerrillamail.de",
  "sharklasers.com",
  "10minutemail.com",
  "10minutemail.net",
  "20minutemail.com",
  "temp-mail.org",
  "tempmail.com",
  "tempmail.net",
  "tempmailo.com",
  "tempmail.plus",
  "tempinbox.com",
  "tempinbox.net",
  "throwawaymail.com",
  "yopmail.com",
  "yopmail.fr",
  "yopmail.net",
  "dispostable.com",
  "maildrop.cc",
  "mintemail.com",
  "getnada.com",
  "getairmail.com",
  "fakeinbox.com",
  "mohmal.com",
  "mohmal.in",
  "emailondeck.com",
  "moakt.com",
  "moakt.cc",
  "inboxkitten.com",
  "mailnesia.com",
  "trbvm.com",
  "mytemp.email",
  "discard.email",
  "mail-temporaire.fr",
  "spambog.com",
  "trashmail.com",
  "trashmail.net",
  "burnermail.io",
  "1secmail.com",
  "1secmail.net",
  "1secmail.org",
  "mailcatch.com",
  "fakemailgenerator.com",
  "emailfake.com",
  "crazymailing.com",
  "mail7.io",
  "anonbox.net",
  "deadaddress.com",
  "jetable.org",
  "incognitomail.com",
  "mail-temp.com",
  "mt2015.com",
  "wegwerfemail.de",
  "einrot.com",
  "spam4.me",
  "mailnull.com",
  "nada.email",
  "tempmailaddress.com",
]);

/** True if `email`'s domain is a known disposable/throwaway provider. */
export function isDisposableEmail(email: string): boolean {
  const domain = email.trim().toLowerCase().split("@").pop();
  if (!domain) return false;
  return DISPOSABLE_EMAIL_DOMAINS.has(domain);
}
