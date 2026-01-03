import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  site: 'https://corrjo.github.io',
  base: '/binder-website',
  integrations: [tailwind()],
  output: 'static',
});
