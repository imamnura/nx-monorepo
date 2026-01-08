import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';

export default defineConfig({
  root: __dirname, // Pastikan root adalah folder library ini
  plugins: [
    react(),
    nxViteTsPaths()
  ],
  test: {
    environment: 'jsdom',
    globals: true,
    // setupFiles: ['libs/cars/src/test-setup.ts'],
    setupFiles: ['./src/test-setup.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    silent: false,
    logHeapUsage: true,
    // onConsoleLog(log: string, type: 'stdout' | 'stderr'): false | void {
    //     // Tampilkan log ke terminal
    //     console.log(`[TEST LOG] ${type}:`, log);
    //     // Anda bisa tambahkan filter di sini jika perlu
    //     // if (log.startsWith('PENTING:')) return false; // Abaikan log tertentu
    //   },
  },
});
