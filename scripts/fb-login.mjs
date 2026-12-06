import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PROFILE_DIR = path.join(ROOT, '.browser-profile');

async function main() {
  console.log(`Opening persistent Chrome profile at:\n  ${PROFILE_DIR}`);
  console.log('Please log into Facebook in the browser window.');
  console.log('When you see your logged-in feed, close the Chrome window to save your session cleanly.\n');

  const context = await chromium.launchPersistentContext(PROFILE_DIR, {
    channel: 'chrome',
    headless: false,
    viewport: null
  });

  const page = context.pages()[0] || await context.newPage();
  await page.goto('https://www.facebook.com/', { waitUntil: 'domcontentloaded' });

  await new Promise((resolve) => {
    context.on('close', resolve);
  });

  console.log('Browser closed. Persistent Facebook session saved to .browser-profile/');
}

main().catch((err) => {
  console.error('Failed to launch login browser:', err);
  process.exit(1);
});
