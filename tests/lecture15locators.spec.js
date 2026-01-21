import  {test,expect} from '@playwright/test'
import { beforeEach } from 'node:test'

test('unsuccessful login check', async ({page}) =>
{
   
     const userName =page.locator('#username')
    const password =page.locator('[type=password]')
    const signIn= page.locator('#signInBtn')
    const url = 'https://rahulshettyacademy.com/loginpagePractise/'

    await page.goto(url)
    console.log(await page.title())
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy")

    await userName.fill("rahulshetty")
    await password.fill("learning")
    await signIn.click()
    console.log(await page.locator('[style*=block]').textContent())
    await expect(page.locator('[style*=block]')).toContainText("Incorrect")

}
)

test('succesful login', async({page}) =>

{

     const userName =page.locator('#username')
    const password =page.locator('[type=password]')
    const signIn= page.locator('#signInBtn')
    const url = 'https://rahulshettyacademy.com/loginpagePractise/'
    const itemname = page.locator('.card-body a')

    await page.goto(url)
    await userName.fill("rahulshettyacademy")
    await password.fill("learning")
    await signIn.click()
//  console.log(await itemname.nth(0).textContent())
//  console.log(await itemname.nth(1).textContent())
//  console.log(await itemname.nth(2).textContent())
//  console.log(await itemname.nth(3).textContent())
//await page.waitForLoadState('networkidle')
await itemname.first().waitFor()
 const allTitles = await itemname.allTextContents()
 console.log(allTitles)


}
)
