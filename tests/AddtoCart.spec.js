import  {test,expect} from '@playwright/test'

test.only('login & add product', async ({page})  => {

    // locators
    const emailInput = page.getByPlaceholder('email@example.com')
    const password = page.locator('#userPassword')
    const login = page.locator('#login')
    const products = page.locator('.card-body')
    const productname = "iphone 13 pro"

    // login steps
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    const userEmail= 'yashu.arya@gmail.com'
    await emailInput.fill(userEmail);
    await password.fill('Happy@12345')
    await login.click()
    
    //wait for full page to load/api calls completed
    await page.waitForLoadState('networkidle')
    await page.locator('.card-body b').first().waitFor()
    // products
    // const titles = await page.locator('.card-body b').allTextContents()
    // console.log(titles)
    //const count =  await products.count()
    //console.log(count)

    // important to understand chaining of locators
    await page.locator('.card-body').filter({hasText:'iphone 13 pro'})
    .getByRole("button",{name:'Add to Cart'}).click()

           
    


    //product filtering based on name & addition to cart

    // for(let i=0; i<count; i++)
    // {
    //     if(await products.nth(i).locator("b").textContent() === productname)
    //     {
    //         await products.nth(i).locator("text = Add To Cart").click()
    //         console.log(productname + "Added to Cart")
    //         break;
    //     }
    // }

    // verify the added product in cart
    const cart = page.locator('[routerlink*="cart"]')
    const checkout = page.locator('text ="Checkout"')
    const creditcardnumber = page.locator('.input').first()
    const month = page.locator('select.input').first()
    const year = page.locator('select.input').last()
    const cvv = page.getByText('CVV Code').locator('..').locator('input')
    const nameOnCard = page.getByText('Name on Card').locator('..').locator('input[type="text"]')
    const coupon = page.getByText('Apply Coupon').locator('..').locator('input[name="coupon"]')
    const couponButton = page.getByRole('button',{name: 'Apply Coupon'})
    
    // goto cart
    await cart.click()
    // verify that product added to cart
    await page.locator('div li').first().waitFor()
    const itemFound = await page.locator("h3:has-text('iphone 13 pro')").isVisible()
    expect (itemFound).toBeTruthy()
    // move to checkout page
    await checkout.click()
    await creditcardnumber.fill("1234567891230000")
    await month.click()
    await month.selectOption('12')
    await year.click()
    await year.selectOption('28')
    await cvv.fill('399')
    await nameOnCard.fill("Supragya")
    await coupon.fill("rahulshettyacademy")
    await couponButton.click()

    expect(page.locator(".user__name [type='text']").first()).toHaveText(userEmail)

    const inputDD = page.locator("[placeholder*='Country']")
    await inputDD.click()
    await inputDD.pressSequentially('ind')
    //const countryDD = page.locator(".ta-results")
    //await countryDD.waitFor()
    await page.getByRole("button",{name:'India'}).nth(1).click()
    // const optionsCount = await countryDD.locator("button").count()
    
    // for (let i=0; i< optionsCount; ++i)
    // {
    //     const text= await countryDD.locator("button").nth(i).textContent()
    //     if(text === " India")
    //     {
    //         await countryDD.locator("button").nth(i).click()
    //         break
    //     }
        const placeOrder = page.locator(".action__submit")
        await placeOrder.click()




    
}
)

