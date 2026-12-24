import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// Todo lo que se prueba acá son funciones puras: los tests corren en node, sin DOM.
export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
});
