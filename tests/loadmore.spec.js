const{test, expect, chromium}=require('@playwright/test');

test('load more', async({page})=>{
    await page.goto('https://www.jennair.com/ranges/all-ranges.html?plp=%253AnewestProduct%253Acategory%253ARanges&plpView=list');
    await page.getByRole('button', {name:'Load More'}).scrollIntoViewIfNeeded();
    const loadmorecta= page.getByRole('button', {name:'Load More'});
    const itembox= page.locator('.plp-item-box');
    while( await loadmorecta.isVisible() && await loadmorecta.isEnabled())
    {
      await loadmorecta.click();
      await itembox.last().waitFor({state:'attached', timeout:15000});
    }
    await page.screenshot({path: 'tests/screenshots/'+'allproducts.png', fullPage:true});
    const total= await itembox.count();
    console.log("total products count is "+total);
});

test.skip('load more1', async ({ page }) => {
    await page.goto('https://www.jennair.com/ranges/all-ranges.html?plp=%253AnewestProduct%253Acategory%253ARanges&plpView=list');
 
    // Scroll to load more button
    const loadmorecta = page.getByRole('button', { name: 'Load More' });
    await loadmorecta.scrollIntoViewIfNeeded();
 
    const itembox = page.locator('.plp-item-box');
 
    while (await loadmorecta.isVisible()) {
        await loadmorecta.click();
        await itembox.last().waitFor({ state: 'attached', timeout: 15000 });
    }
 
    console.log("all products loaded");
});
