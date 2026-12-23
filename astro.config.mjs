import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://iliassbik.github.io',
  base: '/portfolio',
  output: 'static',
  vite: { plugins: [tailwindcss()] },
});
