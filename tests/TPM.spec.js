import  {test,expect} from '@playwright/test'

test('login & Title check', async ({page}) =>
{

await page.goto("http://phxtpmman119.snphxprshared1.gbucdsint02phx.oraclevcn.com:8001/tpm/tpm-ui")
await page.waitForLoadState('networkidle')
await page.title()
await expect(page).toHaveTitle("Oracle TPM | Textura Payment Management Login");
await page.locator("input[aria-label='Username']").fill("gc1")
await page.locator("input[aria-label='Password']").fill("wert66")
await page.getByRole('button',{name:"Sign in"}).click()
await page.waitForLoadState('networkidle')
await page.getByRole('button',{name:'Tools'}).click()
await page.locator("a[title='Integration Home']").click()



}
);