import { defineConfig } from 'astro/config';

// Gera CSS e JS como arquivos externos (sem <style>/<script> inline),
// para a Content-Security-Policy do public/_headers funcionar sem 'unsafe-inline'.
export default defineConfig({
  build: {
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
});
