import  {test,expect} from '@playwright/test'

test('Calender validation', async ({page}) =>
{
    const month ="6"
    const year = "2027"
    const date = "15"
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers")
    await page.locator(".react-date-picker--enabled").click()
    await page.locator(".react-calendar__navigation__label").click()
    

}
);