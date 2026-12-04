/**
 * Screenshot the built site (desktop 3D scenes + mobile fallback).
 * Usage: npm run preview (in another shell), then: node scripts/shoot.mjs
 */
import { chromium } from 'playwright-core';

const EXE = '/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
const URL = process.env.SITE_URL || 'http://localhost:4173/';

const browser = await chromium.launch({
  executablePath: EXE,
  args: [
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
  ],
});

async function scrollToFraction(page, frac) {
  await page.evaluate((f) => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo(0, max * f);
  }, frac);
  await page.waitForTimeout(3200); // let Lenis + camera damping settle
}

/** Wait until the preloader lifts (textures loaded) and the hero headline is revealed. */
async function waitForHeroReady(page) {
  await page.waitForFunction(() => !document.querySelector('[data-preloader]'), null, { timeout: 120000 });
  await page.waitForFunction(
    () => {
      const spans = [...document.querySelectorAll('#hero-overlay .mask-line > span')];
      return spans.length > 0 && spans.every((el) => {
        const m = getComputedStyle(el).transform;
        return m === 'none' || /matrix\(1, 0, 0, 1, 0, 0\)/.test(m);
      });
    },
    null,
    { timeout: 60000 },
  );
  await page.waitForTimeout(2500); // let the ring spin + camera damp settle
}

// ---- Desktop ----
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
page.setDefaultTimeout(180000);
page.on('console', (msg) => {
  if (msg.type() === 'error') console.log('[console.error]', msg.text().slice(0, 300));
});
await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
await waitForHeroReady(page); // preloader (gated on texture load) + headline reveal
await page.screenshot({ timeout: 120000, path: 'shots/01-hero.png', timeout: 120000 });
console.log('hero done');

await scrollToFraction(page, 0.14); // mid-dive: tiles streaming past the edges
await page.screenshot({ timeout: 120000, path: 'shots/02-portal.png' });
console.log('portal done');

await scrollToFraction(page, 0.42);
await page.screenshot({ timeout: 120000, path: 'shots/03-services.png' });
console.log('services done');

await scrollToFraction(page, 0.7);
await page.screenshot({ timeout: 120000, path: 'shots/04-gallery.png' });
console.log('gallery done');

await scrollToFraction(page, 0.97);
// cert thumbnails are lazy-loaded DOM images — wait until they have decoded
await page.waitForFunction(
  () => [...document.querySelectorAll('#scene-finale img')].every((i) => i.complete && i.naturalWidth > 0),
  null,
  { timeout: 60000 },
);
await page.waitForTimeout(800);
await page.screenshot({ timeout: 120000, path: 'shots/05-finale.png' });
console.log('finale done');

await page.close();

// ---- Mobile fallback ----
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mobile.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
await mobile.waitForTimeout(2500);
await mobile.screenshot({ timeout: 120000, path: 'shots/06-mobile-hero.png' });
await mobile.evaluate(() => window.scrollTo(0, 1400));
await mobile.waitForTimeout(1200);
await mobile.screenshot({ timeout: 120000, path: 'shots/07-mobile-work.png' });
console.log('mobile done');

await browser.close();
console.log('All screenshots saved to shots/');
