import { createRequire } from 'module'; import fs from 'fs';
const { chromium } = createRequire(import.meta.url)('playwright'); const b = await chromium.launch(); const s = fs.readFileSync('public/icon.svg', 'utf8');
for (const n of [192, 512]) { const p = await b.newPage({ viewport: { width: n, height: n } }); await p.setContent(`<style>*{margin:0}svg{width:${n}px;height:${n}px;display:block}</style>${s.replace('rx="22"', '')}`); await p.screenshot({ path: `public/icon-${n}.png` }); } await b.close();
