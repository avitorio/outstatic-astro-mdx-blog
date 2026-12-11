// @ts-check
import { existsSync } from 'node:fs';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { codeBlock } from './src/lib/shiki-code-block.ts';

// Read SITE_URL from a local .env file when there is one.
// Variables that are already set (for example in your host's settings) take precedence.
if (existsSync('.env')) process.loadEnvFile('.env');

// The public URL of your blog. Used for canonical URLs, Open Graph tags, RSS, sitemap and robots.txt.
const site = process.env.SITE_URL || 'https://example.com';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [mdx(), sitemap({ filter: (page) => !/\/404\/?$/.test(page) })],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
      transformers: [codeBlock()],
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
