const { expect, test } = require('@playwright/test');

test.skip('click', async({page})=>{
    
    await page.goto('https://www.jennair.com/refrigeration/columns/all-column-refrigerators-freezers.html?plp=%253AnewestProduct%253Acategory%253ARefrigerationColumns%253ARefrigeratorWidth%253A36%2520IN.&plpView=list');
    page.setDefaultTimeout(90000);
    const id= page.locator('.plp-item-model-value');
    const name= page.locator('a.plp-item-detail-link.plp-item-name-link.tooltip-trigger.plp-item-name-clamped.en_US');
    const add= page.locator(':text-is("ADD TO PACKAGE")');
    console.log(add.length);

});

test('string to array', async({page})=>{
    const str= "8999, 4500, 1200";
    const arr= parseFloat(str);
    console.log(arr);
})