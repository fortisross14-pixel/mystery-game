// shot.mjs: drive the built game and take pictures. usage: node art/shot.mjs <script.mjs>
import { createRequire } from 'module';
export const { chromium } = createRequire(import.meta.url)('playwright');
