const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  // Navigate to a site to test
  await page.goto('https://github.com/NewNexus001');
  // Extract the title
  const title = await page.title();
  console.log('Successfully browsed page title:', title);
  await browser.close();
})();
