import tsconfigPaths from 'vite-tsconfig-paths'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    globals: true,
    environment: 'node',
    setupFiles: [
      './__tests__/setup/setup-matchers.ts',
      './__tests__/setup/truncate-tables.ts',
      './__tests__/setup/seed-user.ts',
    ],
    // globalSetup: ['./__tests__/setup/database-setup.ts'],
    coverage: { provider: 'v8' },
    testTimeout: 10_000,
    silent: 'passed-only',
  },
})
