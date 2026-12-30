// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  vite: {
      plugins: [tailwindcss()]
	},

  server: {
    allowedHosts: ['.ngrok-free.app']
  },
  // Portrait photos live on Google Drive and are copied into the build (see src/data/photos.ts).
  image: {
      domains: ['lh3.googleusercontent.com']
	},

  integrations: [react(), mdx()]
});