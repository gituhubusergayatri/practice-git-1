const{test, expect, chromium}=require('@playwright/test');
const{When, Then, And, setDefaultTimeout}=require('@cucumber/cucumber');
setDefaultTimeout(90000);

let browser,context,page;

When('i open the jennair site login modal by clicking login in header', async()=> {
      browser = await chromium.launch({headless:false});
      context = await browser.newContext();
      page= await context.newPage();
      await page.goto('https://www.jennair.com/');
      await page.locator('#content-block-3e182e023d').click();
      page.waitForTimeout(90000);
    
});


When('entering valid credentials username as {string} and password as {string}', async (username, password)=> {
      await page.locator('#field-24').fill(username);
      await page.locator('#field-25').fill(password);
});

  

Then('clicking on login button', async ()=> {
    await page.getByRole('button', {name:'Log In'}).click();
});

 
  
Then('verifies successfull login', async ()=> {
    await expect(page).toHaveTitle('My Account - Saved Packages');
    await page.locater('.chakra-link css-8zl087').click();
    console.log("login successfull");   
});