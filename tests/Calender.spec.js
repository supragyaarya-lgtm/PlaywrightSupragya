import  {test,expect} from '@playwright/test'

test('Calender validation', async ({page}) =>
{
    const month ="6"
    const year = "2027"
    const date = "15"
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers")
    await page.locator(".react-date-picker--enabled").click()
    await page.locator(".react-calendar__navigation__label").click()
    await page.locator(".react-calendar__navigation__label").click()
    await page.getByText(year).click()
    await page.locator(".react-calendar__year-view__months__month").nth(Number(month)-1).click()
    await page.locator("//abbr[text()='"+date+"']").click()
    // it is important to note that we can use xpath like this ^
    

}
);