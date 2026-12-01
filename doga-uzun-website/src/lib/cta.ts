import { site } from '../config/site';
import { path, useT, type Lang } from '../i18n/ui';

/**
 * The primary booking call to action. Says what happens next:
 * "See available times" when an online calendar is set up, otherwise "Request a first call".
 */
export function bookCta(lang: Lang, params?: Record<string, string>) {
  const t = useT(lang);
  const qs = params && Object.keys(params).length ? `?${new URLSearchParams(params)}` : '';
  return site.bookingUrl
    ? { href: `${path('contact', lang)}${qs}#randevu`, label: t('cta.bookTimes') }
    : { href: `${path('contact', lang)}${qs}`, label: t('cta.book') };
}
