import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const VIRTUAL_DISABLED_GIF = '\0disabled-profile-prank-gif';

function isPrankEnabled(rootDir: string): boolean {
  try {
    const cfg = fs.readFileSync(path.resolve(rootDir, 'src/config/easterEgg.ts'), 'utf8');
    return /export\s+const\s+ENABLE_PROFILE_PRANK\s*=\s*true\b/.test(cfg);
  } catch {
    return false;
  }
}

function prankAssetGate(): Plugin {
  const rootDir = import.meta.dirname;
  return {
    name: 'prank-asset-gate',
    apply: 'build',
    enforce: 'pre',
    resolveId(source) {
      if (!isPrankEnabled(rootDir) && source.includes('profile-easter-egg.gif')) {
        return VIRTUAL_DISABLED_GIF;
      }
      return null;
    },
    load(id) {
      if (id === VIRTUAL_DISABLED_GIF) {
        return 'export default "";';
      }
      return null;
    },
  };
}

export default defineConfig({
  plugins: [prankAssetGate(), react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src')
    }
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts']
  }
});
