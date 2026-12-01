import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../config/site';
import { routes } from '../i18n/ui';

/** Sitemap with hreflang pairs for every page in both languages. */
export const GET: APIRoute = async () => {
  const pairs: { tr: string; en: string }[] = Object.values(routes).map((r) => ({ tr: r.tr, en: r.en }));

  for (const name of ['recipes', 'blog'] as const) {
    const entries = await getCollection(name);
    const base = name === 'recipes' ? routes.recipes : routes.blog;
    const byKey = new Map<string, { tr?: string; en?: string }>();
    for (const e of entries) {
      if ('draft' in e.data && e.data.draft) continue;
      const slot = byKey.get(e.data.key) ?? {};
      slot[e.data.lang] = `${base[e.data.lang]}${e.data.slug}/`;
      byKey.set(e.data.key, slot);
    }
    for (const p of byKey.values()) if (p.tr && p.en) pairs.push({ tr: p.tr, en: p.en });
  }

  const abs = (p: string) => new URL(p, site.url).href;
  const urls = pairs.flatMap((p) =>
    (['tr', 'en'] as const).map(
      (lang) => `  <url>
    <loc>${abs(p[lang])}</loc>
    <xhtml:link rel="alternate" hreflang="tr" href="${abs(p.tr)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${abs(p.en)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(p.tr)}"/>
  </url>`,
    ),
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
