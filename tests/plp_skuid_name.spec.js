//const { setDefaultTimeout } = require('@cucumber/cucumber');
//const{ test, expect}=require('@playwright/test');
import{test, expect} from '@playwright/test';
test.setTimeout(90000);
test('name and id', async({page})=>{
    await page.goto('https://www.jennair.com/refrigeration/columns/column-refrigerators.html?plp=%253Aprice-asc%253Acategory%253ARefrigerationColumns%253ARefrigerator%2520Type%253AWine&plpView=list');
    page.setDefaultTimeout(90000);
    const id= page.locator('.plp-item-model-value');
    const name= page.locator('a.plp-item-detail-link.plp-item-name-link.tooltip-trigger.plp-item-name-clamped.en_US');
    let add= await page.locator('svg:visible');
    const allids= await id.allTextContents();
    const allname= await name.allTextContents();
    const amtasstring= await page.locator('.plp-item-price-line-1:visible');
    const count= allids.length;
    const pricesasnum=[]
    console.log( 'the total no od products:'+ count);
    for( let i = 0; i < count; i++){
    const id= allids[i].trim();
    const name= allname[i].trim();
    const textprice= await amtasstring.nth(i).innerText();
     const price= textprice.split(/\$/)[1].replace(/,/g, "");
     const cprice=parseFloat(price);
     pricesasnum.push(cprice);
    //const count= await amtasstring;
    //add[i].click();
    console.log('the model ID is '+ id + `and name is :  ${name} and the price is ${price}`);
   
    }
    const isSorted = pricesasnum.every((val, i, arr) => !i || arr[i - 1] <= val);

    if (isSorted) {
    console.log("✅ The list is in ascending order.");
} else {
    console.log("❌ The list is NOT in ascending order.");
}

});

test.skip('extract all model IDs', async({page})=>{
    // 1. Navigate to the page
    await page.goto('https://www.jennair.com/refrigeration/columns/all-column-refrigerators-freezers.html?plp=%253AnewestProduct%253Acategory%253ARefrigerationColumns%253ARefrigeratorWidth%253A36%2520IN.&plpView=list');

    // 2. Define the locator for the model ID elements
    const modelIdLocator = page.locator('.plp-item-model-value');

    // 3. Wait for at least one model ID to be visible to ensure the page has loaded
    await modelIdLocator.first().waitFor({state: 'visible'});

    // 4. Use allTextContents() to efficiently extract the text from ALL matching elements
    const allModelIds = await modelIdLocator.allTextContents();

    // 5. Clean up the array (remove extra whitespace/newlines) and print the results
    const totalCount = allModelIds.length;
    console.log(`\n Successfully found ${totalCount} model IDs.`);
    console.log('--- Model List ---');

    for(let i = 0; i < totalCount; i++) {
        const id = allModelIds[i].trim(); // Use .trim() to clean up whitespace
        console.log(`Model ${i + 1}: ${id}`);
    }
    console.log('------------------');
});

test.skip('click', async({page})=>{
    
    await page.goto('https://www.jennair.com/refrigeration/columns/all-column-refrigerators-freezers.html?plp=%253AnewestProduct%253Acategory%253ARefrigerationColumns%253ARefrigeratorWidth%253A36%2520IN.&plpView=list');
    page.setDefaultTimeout(90000);
    const id= page.locator('.plp-item-model-value');
    const name= page.locator('a.plp-item-detail-link.plp-item-name-link.tooltip-trigger.plp-item-name-clamped.en_US');
    const add= page.locator(':text-is("ADD TO PACKAGE")');
    console.log(add.length);

});

test.skip('filters', async({page})=>{
    await page.goto('https://www.jennair.com/refrigeration/columns/column-refrigerators.html?plp=%253AnewestProduct%253Acategory%253ARefrigerationColumns&plpView=list');
    const checkboxes= `[data-facet-name="Refrigerator Types"][data-facet-value="Wine"]`;
    await page.locator('#onetrust-accept-btn-handler').click(); 
    await page.locator(checkboxes).scrollIntoViewIfNeeded();
    await page.locator(checkboxes).click();
    await page.screenshot({path: 'tests/screenshots/'+ 'tick.png'});
    const value= await page.locator('.plp-facet-group-title').allInnerTexts();
    
    console.log(value);
    await expect(value).toContain('DOOR SWING');
})

test.skip('SORT by', async({page})=>{
    await page.goto('https://www.jennair.com/refrigeration/columns/column-refrigerators.html?plp=%253AnewestProduct%253Acategory%253ARefrigerationColumns%253ARefrigerator%2520Type%253AWine&plpView=list');
    const sort=await page.locator('.form-select-input');
    await sort.selectOption('Price (Lowest to Highest)');
    await page.screenshot({path: 'tests/screenshots/'+ 'sort.png'});

})