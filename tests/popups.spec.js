 import  {test,expect} from '@playwright/test'

test('handle confirm popup', async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    
  page.on('dialog', async dialog => dialog.accept())

  await page.click('#confirmbtn');
});

  
   


           
    


       


