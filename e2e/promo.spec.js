const{test, expect}= require('@playwright/test');
const { log } = require('console');


test.skip('addmultiple', async({page})=>{

    await page.goto('https://www.jennair.com/refrigeration/columns/all-column-refrigerators-freezers.html?plp=%253AnewestProduct%253Acategory%253ARefrigerationColumns&plpView=list');
    await page.getByRole('button', {name:'Package Builder'}).click();
    await page.screenshot({path: 'tests/screenshots/'+ 'withoutitem.png', fullPage:true});
    const addbtns= page.locator('.add-to-package-cta__text');
    for(let i=0; i<2;i++){
        await addbtns.nth(i).click();
        console.log("added "+ i+ "item");
    }
    console.log("added");

    const amtasstring= page.locator('.plp-item-price-line-1 single-price-line dpc-brand-text-offset');
    console.log(amtasstring);
    await page.screenshot({path: 'tests/screenshots/'+ 'withitem.png', fullPage:true});


});

test('value', async({page})=>{

await page.goto('https://www.jennair.com/refrigeration/columns/all-column-refrigerators-freezers.html?plp=%253AnewestProduct%253Acategory%253ARefrigerationColumns&plpView=list');

//opening full page
await page.getByRole('button', {name:'Load More'}).scrollIntoViewIfNeeded();
const loadmorecta= page.getByRole('button', {name:'Load More'});
const itembox= page.locator('.plp-item-box');
while( await loadmorecta.isVisible() && await loadmorecta.isEnabled())
{
    const loader = page.locator('.plp-loading');
    await loadmorecta.click({ force: true });
    await loader.waitFor({ state: 'hidden', timeout: 10000 });
}

const amtasstring= page.locator('.plp-item-price-line-1:visible');
const count= await amtasstring.count();
let totalprice=0;
for(let x=0;x<count;x++){

const textprice= await amtasstring.nth(x).innerText();
const price= textprice.split(/\$/)[1].replace(/,/g, "");
const arrprice= parseInt(price);
console.log(arrprice);
totalprice= totalprice+ arrprice;
}

console.log(totalprice);
});