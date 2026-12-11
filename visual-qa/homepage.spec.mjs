import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { test, expect } from '@playwright/test';
import png from 'pngjs';

const referenceRoot = resolve(import.meta.dirname, 'reference');
const candidate = process.env.VISUAL_CANDIDATE_URL || 'http://127.0.0.1:4113/';
const mime = new Map(Object.entries({ html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', webp: 'image/webp', svg: 'image/svg+xml', png: 'image/png', ico: 'image/x-icon' }));
let server;
let reference;

test.beforeAll(async () => {
  const html = (await readFile(resolve(referenceRoot, 'index.html'), 'utf8')).replace('<html lang="en">', '<html lang="en" data-preview>');
  const assets = resolve(referenceRoot, 'public');
  server = createServer(async (request, response) => {
    const pathname = new URL(request.url, 'http://127.0.0.1').pathname;
    if (pathname === '/') {
      response.writeHead(200, { 'Content-Type': mime.get('html') }).end(html);
      return;
    }
    const asset = resolve(assets, `.${pathname}`);
    if (!asset.startsWith(assets + sep)) {
      response.writeHead(404).end();
      return;
    }
    try {
      const body = await readFile(asset);
      response.writeHead(200, { 'Content-Type': mime.get(asset.split('.').pop()) || 'application/octet-stream' }).end(body);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((ready, fail) => server.once('error', fail).listen(0, '127.0.0.1', ready));
  reference = `http://127.0.0.1:${server.address().port}/`;
});

test.afterAll(async () => {
  if (server) await new Promise(ready => server.close(ready));
});

async function open(page, url) {
  const origin = new URL(url).origin;
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    const request = response.request();
    if (new URL(response.url()).origin === origin && response.status() >= 400 && ['image', 'script', 'stylesheet', 'font'].includes(request.resourceType())) {
      errors.push(`${response.status()} ${response.url()}`);
    }
  });
  await page.route('**/*', route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  const response = await page.goto(url);
  expect(response.ok()).toBe(true);
  await expect(page.locator('html')).toHaveAttribute('data-preview', '');
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(Array.from(document.images, async image => {
      image.loading = 'eager';
      await image.decode().catch(() => {});
    }));
  });
  return errors;
}

function compareScreenshots(referenceBytes, pilotBytes) {
  const original = png.PNG.sync.read(referenceBytes);
  const pilot = png.PNG.sync.read(pilotBytes);
  expect([pilot.width, pilot.height]).toEqual([original.width, original.height]);
  let different = 0;
  for (let i = 0; i < original.data.length; i += 4) {
    if (Math.abs(original.data[i] - pilot.data[i]) > 12 ||
        Math.abs(original.data[i + 1] - pilot.data[i + 1]) > 12 ||
        Math.abs(original.data[i + 2] - pilot.data[i + 2]) > 12) different++;
  }
  expect(different / (original.width * original.height), 'Rendered screenshots differ. Review the paired captures.').toBeLessThanOrEqual(0.001);
}

for (const width of [390, 768, 1024, 1440, 1920]) {
  test(`homepage matches the pinned review at ${width}px`, async ({ browser }, info) => {
    const viewport = { width, height: width === 390 ? 844 : 900 };
    const context = await browser.newContext({ viewport, reducedMotion: 'reduce', deviceScaleFactor: 1 });
    try {
      const original = await context.newPage();
      const pilot = await context.newPage();
      const originalErrors = await open(original, reference);
      const pilotErrors = await open(pilot, candidate);
      // Exact source parity catches even changes too small for the full-page image tolerance.
      for (const path of ['/', '/street-to-cellar/arrival.js', '/street-to-cellar/arrival.css', '/concepts/gallery.css']) {
        const expected = await context.request.get(new URL(path, reference).href);
        const actual = await context.request.get(new URL(path, candidate).href);
        expect(expected.ok() && actual.ok()).toBe(true);
        expect((await expected.body()).equals(await actual.body()), `Reference bytes for ${path}`).toBe(true);
      }
      for (const [page, name] of [[original, 'reference'], [pilot, 'pilot']]) {
        const screenshot = await page.screenshot({ fullPage: true, animations: 'disabled', caret: 'hide', path: info.outputPath(`${name}-${width}.png`) });
        await info.attach(name, { body: screenshot, contentType: 'image/png' });
      }
      compareScreenshots(await readFile(info.outputPath(`reference-${width}.png`)), await readFile(info.outputPath(`pilot-${width}.png`)));
      expect([...originalErrors, ...pilotErrors]).toEqual([]);
      await expect(pilot.getByRole('heading', { name: 'Dhanmondi Plaza', exact: true })).toBeVisible();
      expect(await pilot.locator('#floor-directory a').count()).toBe(5);
      expect(await pilot.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      if (width === 390) {
        const menu = pilot.getByRole('button', { name: 'Open navigation menu' });
        await menu.press('Enter');
        const dialog = pilot.getByRole('dialog', { name: 'Navigation menu' });
        await expect(dialog).toBeVisible();
        await pilot.keyboard.press('Escape');
        await expect(dialog).toBeHidden();
        await expect(menu).toBeFocused();
      }
    } finally {
      await context.close();
    }
  });
}
