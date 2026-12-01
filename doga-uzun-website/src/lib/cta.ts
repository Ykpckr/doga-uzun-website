import { site, whatsappLink } from '../config/site';
import { path, useT, type Lang } from '../i18n/ui';

/**
 * The quick-message option: WhatsApp when a number is configured, otherwise an Instagram DM
 * (her Instagram bio says "Bilgi ve randevu için DM").
 */
export function quickMessage(lang: Lang) {
  const t = useT(lang);
  const wa = whatsappLink(lang === 'tr' ? 'Merhaba, ön görüşme hakkında bilgi almak istiyorum.' : 'Hello, I’d like to know more about a first call.');
  return wa
    ? { href: wa, icon: 'whatsapp' as const, label: t('cta.whatsapp'), short: 'WhatsApp' }
    : { href: `https://ig.me/m/${site.instagram}`, icon: 'instagram' as const, label: t('cta.instagram'), short: 'Instagram' };
}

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
