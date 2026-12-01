/**
 * Practice details. Edit this one file to update contact info across the whole site.
 *
 * Empty strings are hidden in production. While running `npm run dev`,
 * every missing value shows as a dashed "eksik" (missing) note, so nothing
 * gets forgotten before launch.
 */
export const site = {
  name: 'Doğa Uzun',
  title: 'Dyt. Doğa Uzun',
  url: 'https://diyetisyendogauzun.com.tr',
  email: 'dytdogauzun@gmail.com',
  instagram: 'dytdogauzun',

  // TODO(Doğa): fill in before launch.
  // Hidden for now at the owner's request. To show again, restore the values:
  //   phone: '0507 119 91 91'   (display format; tel: links add +90 automatically)
  //   whatsapp: '905071199191'  (digits with country code; turns quick-message buttons into WhatsApp)
  phone: '',
  whatsapp: '',
  clinic: {
    name: '', // e.g. 'Doğa Uzun Beslenme Danışmanlığı'
    street: 'Beştepe Mah. Meriç Sk. Milaslı 2000 Plaza, A Blok, Kat 5, No: 17',
    district: 'Yenimahalle',
    city: 'Ankara',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Milasl%C4%B1%202000%20Plaza%2C%20Meri%C3%A7%20Sk.%2C%20Be%C5%9Ftepe%2C%20Yenimahalle%2C%20Ankara', // Google Maps link for the clinic
    mapsEmbed: 'https://maps.google.com/maps?q=Be%C5%9Ftepe%20Mah.%20Meri%C3%A7%20Sk.%20Milasl%C4%B1%202000%20Plaza%20A%20Blok%20No%3A17%2C%20Yenimahalle%2C%20Ankara&z=16&output=embed', // Google Maps embed (no API key needed)
  },
  hours: {
    tr: 'Randevu ile',
    en: 'By appointment only',
  },

  /**
   * Contact form delivery via FormSubmit (no account needed). Requests are emailed to Doğa.
   * The first submission sends her an "Activate Form" email; until she clicks it, FormSubmit holds
   * submissions and delivers them on activation. After activating she can replace the address in this
   * URL with the random alias FormSubmit emails her, so her address isn't in the page source.
   * Leave empty to fall back to opening a pre-filled email in the visitor's mail app.
   */
  formEndpoint: 'https://formsubmit.co/ajax/dytdogauzun@gmail.com',

  /**
   * Online booking: paste a Calendly or Cal.com scheduling link, e.g.
   * 'https://calendly.com/dytdogauzun/on-gorusme' or 'https://cal.com/dytdogauzun/on-gorusme'.
   * When set, the contact page shows a "pick a time" calendar (loaded only when the visitor clicks).
   */
  bookingUrl: '',

  education: {
    tr: 'Lokman Hekim Üniversitesi, Beslenme ve Diyetetik (2025)',
    en: 'Lokman Hekim University, Nutrition and Dietetics (2025)',
  },

  /** Photos: drop files in /public/images and set paths here. */
  images: {
    portrait: '', // e.g. '/images/doga-uzun.jpg' (portrait, at least 1200px tall)
    portraitAlt: { tr: 'Diyetisyen Doğa Uzun', en: 'Dietitian Doğa Uzun' },
    about: '', // e.g. '/images/doga-uzun-klinik.jpg' (second photo for the About page)
    logo: '', // e.g. '/images/logo.svg' (falls back to the typographic wordmark)
    ogImage: '/og-image.png',
  },
} as const;

export const whatsappLink = (text = '') =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}` : '';

/** International form for tel: links and structured data: '0507 119 91 91' becomes '+905071199191'. */
export const phoneIntl = () => {
  const d = site.phone.replace(/\D/g, '');
  return d ? '+90' + d.replace(/^(90|0)/, '') : '';
};

export const clinicAddress = () =>
  [site.clinic.street, site.clinic.district, site.clinic.city].filter(Boolean).join(', ');
