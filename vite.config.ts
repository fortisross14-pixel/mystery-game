import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
const sh = (c: string) => { try { return execSync(c, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return ''; } };
/** The version rises by itself: major.minor from package.json, then the number of changes so far. */
const version = `${JSON.parse(readFileSync('package.json', 'utf8')).version.split('.').slice(0, 2).join('.')}.${process.env.BUILD_NO || sh('git rev-list --count HEAD') || 0}`;
const built = new Date().toISOString();
const stamp = (): Plugin => ({
  name: 'stamp', generateBundle(_, bundle) {
    this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ version, built }) });
    const files = Object.keys(bundle).filter((f) => !f.endsWith('.map'));
    this.emitFile({ type: 'asset', fileName: 'sw.js', source: readFileSync('src/sw.js', 'utf8').replace('__VERSION__', version).replace('__FILES__', JSON.stringify(files)) });
  },
});
export default defineConfig({
  base: './', plugins: [react(), stamp()], define: { __VERSION__: JSON.stringify(version), __BUILT__: JSON.stringify(built) },
  build: { target: 'es2022', chunkSizeWarningLimit: 1200 }, test: { include: ['tests/**/*.test.ts'] },
} as any);
