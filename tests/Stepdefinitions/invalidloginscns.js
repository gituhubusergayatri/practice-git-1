const{test, expect, chromium}=require('@playwright/test');
const{When, Then, And, setDefaultTimeout, Given}=require('@cucumber/cucumber');
setDefaultTimeout(90000);

let browser,page,context;
Given('user is on the homepage', async ()=> {
    browser= await chromium.launch({headless:false});
    context= await browser.newContext({viewport:null, args:['--start-maximized']});
    page= await context.newPage();
    await page.goto('https://www.jennair.com/');
     
      
           
 });

When('clicking the login btn', async ()=> {
      await page.locator('#onetrust-accept-btn-handler').click();
      page.on('cookie', async mycookie=>{
      await expect(mycookie.type()).toContain('confirm');
      await mycookie.accept();
      await page.waitForTimeout(2000);
       });
        await page.locator('#content-block-3e182e023d').click();
       page.waitForTimeout(90000);
      

});

  
Then('clicking the submit btn without entering any details', async ()=>{
         await page.getByRole('button', {name:'Log In'}).click();
});

Then('error popup should display', async ()=> {
        page.on('dialog', async mydialogue =>{
        await expect(mydialogue.type()).toContain('alert');
        await expect(mydialogue.message()).toContain('Please fill in all required fields.');
        await page.waitForTimeout(2000);
      });
      await page.screenshot({path: 'tests/screenshots'+ 'popups.png'}) 
      console.log("login not successfull");
});
