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
test.only('order placement', async({page})  =>  {

    const userEmail = page.getByPlaceholder('email@example.com')
    const password = page.getByPlaceholder('enter your passsword')
    const product = page.locator('.card-body').filter({hasText:"iphone 13 pro"}).getByRole("button",{name:"Add to Cart"})
    const login = page.getByRole("button",{name:"Login"})
    const cartButton = page.locator('[routerlink="/dashboard/cart"]')
    const checkOut = page.getByRole("button",{name:"Checkout"})
    const country = page.getByPlaceholder("Select Country")
    const selectIndia = page.locator("span:has-text('India')").nth(1)
    const placeOrder = page.getByText("PLACE ORDER")

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await userEmail.fill('yashu.arya@gmail.com')
    await password.fill("Happy@12345")
    login.click()
    await product.click()
    await cartButton.click()
    await expect(page.getByText("iphone 13 pro")).toBeVisible()
    await checkOut.click()
    await country.pressSequentially("Ind")
    await selectIndia.click()
    await placeOrder.click()





})
