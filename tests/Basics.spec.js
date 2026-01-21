import  {test,expect} from '@playwright/test'

test('page load', async ({page}) =>
{

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    console.log(await page.title())
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy")

    await page.locator('#username').fill("rahulshetty")
    await page.locator('[type=password]').fill("learning")
    await page.locator('#signInBtn').click()
    console.log(await page.locator('[style*=block]').textContent())
    await expect(page.locator('[style*=block]')).toContainText("Incorrect")

}
);