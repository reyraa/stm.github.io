import { defineConfig } from 'astro/config';

// Deployed to GitHub Pages as a project site:
// https://reyraa.github.io/stm-group/
export default defineConfig({
  output: 'static',
  site: 'https://reyraa.github.io',
  base: '/stm-group',
});
