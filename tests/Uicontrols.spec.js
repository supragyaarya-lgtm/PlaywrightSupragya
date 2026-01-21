import {test,expect} from '@playwright/test'


test('UI controls', async ({page}) => {

    const signIn  = page.locator('#signInBtn')
    const userRadiobutton = page.locator('.radiotextsty').last()
    const documentLink = page.locator("[href*='documents-request']")

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    await page.locator('#username').fill("rahulshettyacademy")
    await page.locator('[type=password]').fill("learning")
    const dropdown = page.locator("select.form-control")
    await dropdown.selectOption('consult')
    await userRadiobutton.click()
    await page.locator('#okayBtn').click()
    await page.locator('#terms').click()
    await expect(userRadiobutton).toBeChecked()

    await page.locator('#terms').uncheck()
    expect(await page.locator('#terms').isChecked()).toBeFalsy()
    await expect(documentLink).toHaveAttribute("class","blinkingText")   
   await page.pause()    
   await signIn.click() 

})