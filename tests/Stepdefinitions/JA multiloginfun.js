const{test, expect, chromium}= require('@playwright/test');
const{When, Then, And, Given, setDefaultTimeout} = require('@cucumber/cucumber')
setDefaultTimeout(90000);

let browser,page,context;
Given('user is on the login modal in different pages', async ()=> {
          browser= await chromium.launch({headless:false});
          context= await browser.newContext();
          page= await context.newPage();
          await page.goto('https://www.jennair.com/');
          //await page.locator('#onetrust-accept-btn-handler').click();
        
});

When('user enters valid username and password for multiple users', async function (dataTable) {
          const credentials= dataTable.hashes();
          for (x of credentials)
          {
            await page.locator('#content-block-3e182e023d').click();
            const uemailid=x.username;
            const pwd= x.password;
            
            await page.locator('#field-24').fill(uemailid);
            await page.locator('#field-25').fill(pwd);
            await page.getByRole('button', {name:'Log In'}).click();
            //await page.waitforTimeout(3000);
            //await expect(page).toHaveTitle('My Account - Saved Packages');
            console.log("login successfull for "+ uemailid);
            await page.getByRole('link', { name: 'Sign out' }).scrollIntoViewIfNeeded();
            await page.getByRole('link', { name: 'Sign out' }).click();
            await expect(page).toHaveTitle('High-End Home & Kitchen Appliances | JennAir');

          }
});

 

Then('verify login is succesful and cloe browser', async function () {
          console.log("logged out successfully");
          await context.close();
          await browser.close();
});