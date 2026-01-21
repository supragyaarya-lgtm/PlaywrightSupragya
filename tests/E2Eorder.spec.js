import  {test,expect} from '@playwright/test'

test('user registration', async ({page}) =>
{
const registerationLink = page.locator('a.btn1')
const username = page.getByPlaceholder('First Name')
const lastName = page.locator('#lastName')

const userEmail = page.locator('#userEmail')
const userMobile = page.locator('#userMobile')
const dropdown = page.locator("select.custom-select")
const maleradiobutton= page.getByRole('radio',{name:'FeMale'})
const password = page.locator('#userPassword')
const confirmpassword = page.locator('#confirmPassword')
const checkbox18 = page.locator('input[type="checkbox"]')
const registerbutton = page.locator('#login')



await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
await registerationLink.click()
await username.fill('yashu')
await lastName.fill('arya')
await userEmail.fill('yashu.arya@gmail.com')
await userMobile.fill('8800210303')
await maleradiobutton.click()
await dropdown.click()
await dropdown.selectOption('Engineer')
await password.fill('Happy@12345')
await confirmpassword.fill('Happy@12345')
await checkbox18.click()
await registerbutton.click()


}
)
