// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages:
// - Repositório "SEU-USUARIO.github.io": site = 'https://SEU-USUARIO.github.io', base = '/'
// - Qualquer outro nome (ex.: "portfolio"): base = '/portfolio'
export default defineConfig({
  site: 'https://alpakaless.github.io',
  base: '/',
  trailingSlash: 'ignore',
});
