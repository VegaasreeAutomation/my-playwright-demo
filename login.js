const { chromium } = require('@playwright/test'); //import browser to use chrome

(async () => { //to use await
  const browser = await chromium.launch({ headless: false }); //launch browser
  const context = await browser.newContext(); //new session in browser
  const page = await context.newPage(); //new page or tab in browser

  await page.goto('https://github.com/login'); //page navigates to github page
  await page.fill('#login_field', 'Vegaasree.automation@gmail.com'); //fill the page with username
  await page.fill('#password', 'Vegaasree@123'); //fill the password
  await page.click('input[type="submit"]'); //click the submit to proceed login
 
  console.log("Login successful"); //for confirmation 

  await page.waitForTimeout(5000); //wait until login success
  await context.storageState({ path: 'auth.json' }); //saves the credential and creates the json file while it executes
  await browser.close(); //closes the browser
  
})();