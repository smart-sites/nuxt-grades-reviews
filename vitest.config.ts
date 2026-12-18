import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    alias: {
      // The component test runs without Nuxt; the app tests build real Nuxt apps.
      '#imports': fileURLToPath(new URL('./test/stubs/imports.ts', import.meta.url)),
    },
  },
  test: {
    include: ['test/**/*.test.{js,ts}'],
    testTimeout: 120000,
    hookTimeout: 300000,
  },
})
