import {test , expect} from '@playwright/test'

test ('Browser playwright test', async ({browser})=>
{
//chrome - 
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://demowebshop.tricentis.com/");
console.log(await page.title());
await expect(page).toHaveTitle("Demo Web Shop");

}
);
 

test ('Page playwright test', async ({page})=>
{

await page.goto("https://rahulshettyacademy.com/");
console.log(await page.title());


}
);