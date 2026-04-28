const fs = require('fs');
const path = require('path');
const express = require('express');
const puppeteer = require('puppeteer');

const DIST_DIR = path.resolve(__dirname, '../dist');
const PORT = process.env.PRERENDER_PORT || 5000;

const ROUTES = [
  '/',
  '/docs',
  '/contact',
  '/privacy-policy',
  '/refund-policy',
];

async function startServer() {
  const app = express();
  app.use(express.static(DIST_DIR));
  return new Promise((resolve) => {
    const server = app.listen(PORT, () => resolve(server));
  });
}

async function launchBrowser() {
  const launchOptions = { args: ['--no-sandbox', '--disable-setuid-sandbox'] };

  if (process.platform === 'linux' || process.env.VERCEL) {
    try {
      const chromiumModule = await import('@sparticuz/chromium');
      const chromium = chromiumModule.default ?? chromiumModule;

      return puppeteer.launch({
        args: [...chromium.args, '--no-sandbox', '--disable-setuid-sandbox'],
        defaultViewport: chromium.defaultViewport,
        executablePath: await chromium.executablePath(),
        headless: chromium.headless,
      });
    } catch (error) {
      console.warn('Serverless Chromium is unavailable; skipping prerender.', error);
      return null;
    }
  }

  try {
    return await puppeteer.launch(launchOptions);
  } catch (error) {
    console.warn('Puppeteer browser is unavailable; skipping prerender.', error);
    return null;
  }
}

async function prerender() {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('Dist directory not found. Run build first.');
    process.exit(1);
  }

  const server = await startServer();
  const browser = await launchBrowser();

  if (!browser) {
    server.close();
    return;
  }

  const page = await browser.newPage();

  for (const route of ROUTES) {
    const url = `http://localhost:${PORT}${route}`;
    console.log('Prerendering', url);
    try {
      await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
      // small delay to allow dynamic content
      await page.waitForTimeout(500);
      const html = await page.content();

      const outPath = route === '/' ? path.join(DIST_DIR, 'index.html') : path.join(DIST_DIR, route.replace(/^\//, ''), 'index.html');
      const outDir = path.dirname(outPath);
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(outPath, html, 'utf8');
      console.log('Wrote', outPath);
    } catch (err) {
      console.error('Failed to prerender', url, err);
    }
  }

  await browser.close();
  server.close();
}

prerender().catch((err) => {
  console.error(err);
  process.exit(1);
});
