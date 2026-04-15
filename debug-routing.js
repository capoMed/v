const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));

  await page.goto('http://localhost:4200/auth/login');
  
  // Login
  await page.fill('input[formControlName="email"]', 'visiteur@bigdeals.com');
  await page.fill('input[formControlName="password"]', '123456');
  await page.click('button[type="submit"]');
  
  // Wait for dashboard to load
  await page.waitForURL('**/dashboards/visiteur', { timeout: 10000 });
  console.log("Logged in and reached dashboard.");
  
  // Click sidebar link
  const link = await page.locator('text="Tous les Deals"');
  await link.click();
  
  await page.waitForTimeout(3000);
  console.log("Current URL after click:", page.url());
  
  await browser.close();
})();
