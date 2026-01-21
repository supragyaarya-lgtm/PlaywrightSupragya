import  {test,expect} from '@playwright/test'

test('Splocators', async ({page}) =>
{

    await page.goto("https://rahulshettyacademy.com/angularpractice")
    //const Name = page.locator(input[type='text'])
    
    //Name.fill("supragya")
    const checkMe = page.getByLabel("Check me out if you Love IceCreams!")
    const gender =  page.getByLabel("Gender")
    const empStat = page.getByLabel("Employed")
    const password = page.getByPlaceholder("Password")
    const Submit = page.getByRole("button",{name:'Submit'})
    const text = page.getByText("Success! The Form has been submitted successfully!.")
    const shopLink = page.getByRole("link",{name:'Shop'})
    const NokiaEdge = page.locator('app-card').filter({hasText:'Nokia Edge'}).getByRole("button")

    await checkMe.check()
    await gender.selectOption("Male")
    await empStat.check()
    await password.fill("happy@123")
    await Submit.click()
    await text.isVisible()
    await shopLink.click()
    await NokiaEdge.click()
     


}
)