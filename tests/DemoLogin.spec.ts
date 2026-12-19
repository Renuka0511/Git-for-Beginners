import {test , expect} from '@playwright/test'

test ('Browser playwright test', async ({browser})=>
{
//chrome - 
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://demowebshop.tricentis.com/");
console.log(await page.title());
await expect(page).toHaveTitle("Demo Web Shop");
await page.getByRole('link' , { name: "Log In"}).click();
//await page.waitForLoadState('networkidle');
await page.getByLabel("Email").fill("abcdef");
const count = await page.locator(".cart-qty").textContent();
console.log(count);
//console.log(count.length);
if (count && count.length > 0) {
    const quantity = count.replace(/[()]/g, "");

console.log(quantity); // "0"
}

// if(count.length)
//  console.log(count.split(" ")[1]);

//const email = page.locator("#Email").inputValue();
//console.log(qnty)
await page.pause();

}
);