import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://diyetisyendogauzun.com.tr',
  trailingSlash: 'ignore',
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
});
