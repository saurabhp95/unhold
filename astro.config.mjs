// astro.config.mjs
import { defineConfig, envField } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import vercel from '@astrojs/vercel'; // 1. Import this

export default defineConfig({
  output: 'server', // 2. This is the key: it tells Astro to be dynamic
  adapter: vercel(), // 3. This tells Astro to build specifically for Vercel
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [react()],
  env: {
    schema: {
      TURSO_CONN: envField.string({context: 'server', access: 'secret'}),
      TURSO_TOKEN: envField.string({context: 'server', access: 'secret' }),

    },
  },
});