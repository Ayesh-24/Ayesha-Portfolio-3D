import { chromium } from 'playwright-core';

const EXE = '/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
const URL = 'http://localhost:4173/';

const browser = await chromium.launch({
  executablePath: EXE,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
page.setDefaultTimeout(120000);
page.on('console', (m) => console.log('[console]', m.type(), m.text().slice(0, 400)));
page.on('pageerror', (e) => console.log('[pageerror]', String(e).slice(0, 600)));
page.on('requestfailed', (r) => console.log('[reqfail]', r.url().slice(0, 120), r.failure()?.errorText));
page.on('response', (r) => {
  if (r.status() >= 400) console.log('[http]', r.status(), r.url().slice(0, 120));
});

await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForTimeout(12000);
const state = await page.evaluate(() => ({
  canvas: Boolean(document.querySelector('canvas')),
  rootChildren: document.getElementById('root')?.childElementCount,
  heroH1: document.querySelector('#hero-overlay h1')?.textContent?.slice(0, 40),
  scrollHeight: document.documentElement.scrollHeight,
}));
console.log('STATE', JSON.stringify(state));
await page.screenshot({ path: 'shots/debug-1.png', timeout: 120000 });

await page.mouse.wheel(0, 3000);
await page.waitForTimeout(3000);
const state2 = await page.evaluate(() => ({ scrollY: window.scrollY, canvas: Boolean(document.querySelector('canvas')) }));
console.log('AFTER SCROLL', JSON.stringify(state2));
await page.screenshot({ path: 'shots/debug-2.png', timeout: 120000 });

await browser.close();
