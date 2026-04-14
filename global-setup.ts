import { chromium } from '@playwright/test';
import { ENV } from './utils/env';
import { LoginPage } from './pages/login-page';

export default async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ baseURL: ENV.baseUrl });

  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.login(
    ENV.standardUsername,
    ENV.standardPassword
  );

  await page.context().storageState({ path: 'storageState.json' });
  await browser.close();
};