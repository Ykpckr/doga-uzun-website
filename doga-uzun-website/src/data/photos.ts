/**
 * Real photos of Doğa and her clinic, cropped from her Instagram (originals in /photo-source).
 * To swap in photo-shoot images later: replace the file in src/assets/photos/ with the same
 * name (any size, ideally 2000px+ on the long edge) and adjust the alt text here if needed.
 * Astro generates AVIF/WebP versions at several sizes automatically.
 */
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';
// Hero: "Red apple fruit on clear glass vase" by Mykola Kolya Korzh, Unsplash License
// (free for commercial use, no attribution required): https://unsplash.com/photos/WWeOJfeH00U
import heroStill from '../assets/photos/hero-still-life.jpg';
import portraitDoor from '../assets/photos/portrait-door.jpg';
import lounge from '../assets/photos/lounge.jpg';
import artwall from '../assets/photos/artwall.jpg';
import doorsign from '../assets/photos/doorsign.jpg';
import tanita from '../assets/photos/tanita.jpg';
import breakfast from '../assets/photos/breakfast.jpg';

export interface Photo {
  src: ImageMetadata;
  alt: Record<Lang, string>;
  /** CSS object-position, to keep the subject in frame when cropped. */
  focus?: string;
}

export const photos = {
  hero: {
    src: heroStill,
    alt: { tr: 'Koyu taş bir yüzeyde nar ve cam şişede kuru çiçekler', en: 'A pomegranate on dark stone beside dried flowers in a glass bottle' },
    focus: '45% 55%',
  },
  portrait: {
    src: portraitDoor,
    alt: { tr: 'Diyetisyen Doğa Uzun’un portresi', en: 'Portrait of dietitian Doğa Uzun' },
    focus: '50% 30%',
  },
  lounge: {
    src: lounge,
    alt: { tr: 'Ankara’daki kliniğin gün ışığı alan bekleme alanı', en: 'The sunlit waiting area of the clinic in Ankara' },
    focus: '50% 60%',
  },
  artwall: {
    src: artwall,
    alt: { tr: 'Klinikte deri koltuğun arkasında duran Monet ve Matisse posterleri', en: 'Monet and Matisse prints behind a leather sofa in the clinic' },
  },
  doorsign: {
    src: doorsign,
    alt: { tr: 'Kapı tabelası: Diyetisyen Doğa Uzun, Uygulama Odası', en: 'Door sign reading Dietitian Doğa Uzun, Consultation Room' },
    focus: '60% 30%',
  },
  tanita: {
    src: tanita,
    alt: { tr: 'Klinikteki Tanita vücut analiz cihazı', en: 'The Tanita body composition analyser at the clinic' },
    focus: '50% 35%',
  },
  breakfast: {
    src: breakfast,
    alt: { tr: 'Yumurta, avokado, peynir, salatalık ve domatesle hazırlanmış dengeli bir kahvaltı tabağı', en: 'A balanced breakfast plate with egg, avocado, cheese, cucumber and tomatoes' },
  },
} satisfies Record<string, Photo>;
