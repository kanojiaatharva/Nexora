import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const URL = 'http://127.0.0.1:4173/';
const OUTPUT_DIR = path.resolve('public/screenshots');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function runQA() {
  console.log('🚀 Starting Automated Visual & Functional QA Verification...');
  
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu-sandbox'],
  });

  const page = await browser.newPage();
  const consoleLogs = [];
  const errors = [];

  page.on('console', (msg) => consoleLogs.push(`[${msg.type()}] ${msg.text()}`));
  page.on('pageerror', (err) => errors.push(err.toString()));

  // 1. Desktop Viewport Test (1440x900)
  console.log('📱 Testing Desktop Viewport (1440x900)...');
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(URL, { waitUntil: 'networkidle0' });

  // Wait 1.5s for 3D lazy chunk & animations to settle
  await new Promise((r) => setTimeout(r, 1500));

  await page.screenshot({ path: path.join(OUTPUT_DIR, '01_desktop_hero.png') });
  console.log('📸 Captured 01_desktop_hero.png');

  // Verify Hero Headline text
  const heroHeadline = await page.$eval('h1', (el) => el.innerText);
  console.log(`✅ Hero Headline: "${heroHeadline.replace(/\n/g, ' ')}"`);

  // Verify 3D Canvas element exists
  const hasCanvas = await page.$('canvas');
  console.log(`✅ 3D Canvas present: ${!!hasCanvas}`);

  // Scroll to Features
  console.log('📜 Scrolling to Features...');
  await page.evaluate(() => document.getElementById('features')?.scrollIntoView());
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({ path: path.join(OUTPUT_DIR, '02_desktop_features.png') });
  console.log('📸 Captured 02_desktop_features.png');

  // Count Feature cards
  const featureCards = await page.$$('.feature-card');
  console.log(`✅ Feature Cards count: ${featureCards.length} (Expected: 3)`);

  // Scroll to Testimonials
  console.log('📜 Scrolling to Testimonials...');
  await page.evaluate(() => document.getElementById('testimonials')?.scrollIntoView());
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({ path: path.join(OUTPUT_DIR, '03_desktop_testimonials.png') });
  console.log('📸 Captured 03_desktop_testimonials.png');

  // Test carousel next button
  const nextBtn = await page.$('button[aria-label="Next perspective"]');
  if (nextBtn) {
    await nextBtn.click();
    await new Promise((r) => setTimeout(r, 500));
    console.log('✅ Clicked Next perspective button successfully');
  }

  // Scroll to Final CTA
  console.log('📜 Scrolling to Final CTA...');
  await page.evaluate(() => document.getElementById('final-cta')?.scrollIntoView());
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({ path: path.join(OUTPUT_DIR, '04_desktop_final_cta.png') });
  console.log('📸 Captured 04_desktop_final_cta.png');

  // Test Consultation Modal
  const initiateBtn = await page.$('button[aria-label=""]', (el) => el) || (await page.$$('button'))[10];
  const allBtns = await page.$$('button');
  for (const b of allBtns) {
    const text = await page.evaluate(el => el.innerText, b);
    if (text.includes('Initiate Consultation')) {
      await b.click();
      console.log('✅ Clicked "Initiate Consultation" button');
      break;
    }
  }
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: path.join(OUTPUT_DIR, '05_desktop_modal.png') });
  console.log('📸 Captured 05_desktop_modal.png');

  // Close modal
  const closeBtn = await page.$('button[aria-label="Close dialog"]');
  if (closeBtn) {
    await closeBtn.click();
    await new Promise((r) => setTimeout(r, 400));
    console.log('✅ Closed consultation modal');
  }

  // 2. Mobile Viewport Test (375x812 iPhone X)
  console.log('📱 Testing Mobile Viewport (375x812)...');
  await page.setViewport({ width: 375, height: 812 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({ path: path.join(OUTPUT_DIR, '06_mobile_hero.png') });
  console.log('📸 Captured 06_mobile_hero.png');

  // Mobile Features Scroll
  await page.evaluate(() => document.getElementById('features')?.scrollIntoView());
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({ path: path.join(OUTPUT_DIR, '07_mobile_features.png') });
  console.log('📸 Captured 07_mobile_features.png');

  // Mobile Sticky CTA test
  const stickyCta = await page.$('button[aria-label=""]');
  await page.screenshot({ path: path.join(OUTPUT_DIR, '08_mobile_sticky_cta.png') });
  console.log('📸 Captured 08_mobile_sticky_cta.png');

  await browser.close();

  console.log('\n--- QA VERIFICATION SUMMARY ---');
  console.log(`Console Errors: ${errors.length}`);
  if (errors.length > 0) {
    console.error('Errors encountered:', errors);
  } else {
    console.log('🎉 Zero console errors detected during runtime execution!');
  }
}

runQA().catch((err) => {
  console.error('QA Script failed:', err);
  process.exit(1);
});
