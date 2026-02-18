const{test, expect, chromium}=require('@playwright/test');

test.skip('cookie', async({page})=>{

await page.goto('https://www.jennair.com/');
    
     page.on('cookie', async mycookie=>{
        await expect(mycookie.type()).toContain('confirm');
        await mycookie.accept();
        await page.waitForTimeout(2000);

       });
       });
test('cookiedeny', async({page})=>{

await page.goto('https://www.jennair.com/');
    
     page.on('cookie', async mycookie=>{
        await expect(mycookie.type()).toContain('confirm');
        await mycookie.dismiss();
        await page.waitForTimeout(20000);
        
       });
       await page.screenshot({path: 'tests/screenshots'+ 'deny.png'});

       });