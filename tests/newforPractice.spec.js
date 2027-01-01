import {expect,test} from '@playwright/test';

test.fail('new code',async({page})=>{

    await page.goto('https://adminuat.amozit.com/login');
   const email = await page.locator("//input[@placeholder='Enter your email']")
   await expect(email).toBeVisible();
   await email.fill("admin@amozit.com")
   await expect(email).toHaveValue("admin@amozit.com")

  const enterpassword = await page.locator("//input[@placeholder='Enter your password']")
   await enterpassword.isVisible();
   await expect(enterpassword).toHaveValue("admin123")
});