const { setDefaultTimeout } = require('@cucumber/cucumber');
const{test, expect}= require('@playwright/test');
const { text } = require('stream/consumers');
test.setTimeout(90000);

test.skip('add', async({page})=>{

    await page.goto('https://www.jennair.com/refrigeration/columns/all-column-refrigerators-freezers.html?plp=%253AnewestProduct%253Acategory%253ARefrigerationColumns&plpView=list');
    await page.getByRole('button', {name:'Package Builder'}).click();
    await page.screenshot({path: 'tests/screenshots/'+ 'withoutitem.png', fullPage:true});
    const addbtn= page.locator('.add-to-package-cta__text').first();
    await addbtn.click();
    console.log("added");
    await page.screenshot({path: 'tests/screenshots/'+ 'item.png', fullPage:true});


});

test.skip('value', async({page})=>{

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

test.skip('addmultiple_with promo logic calc', async({page})=>{
    

    await page.goto('https://www.jennair.com/refrigeration/columns/all-column-refrigerators-freezers.html?plp=%253AnewestProduct%253Acategory%253ARefrigerationColumns&plpView=list');
    
    await page.locator('#onetrust-accept-btn-handler').click();
    await page.getByRole('button', {name:'Load More'}).scrollIntoViewIfNeeded();
    const loadmorecta= page.getByRole('button', {name:'Load More'});
    const itembox= page.locator('.plp-item-box');
while( await loadmorecta.isVisible() && await loadmorecta.isEnabled())
{
    const loader = page.locator('.plp-loading');
    await loadmorecta.click({ force: true });
    await loader.waitFor({ state: 'hidden', timeout: 10000 });
}

    await page.getByRole('button', {name:'Package Builder'}).click();
    await page.screenshot({path: 'tests/screenshots/'+ 'withoutitem.png', fullPage:true});
    
    const addbtns= page.locator('.add-to-package-cta__text');
    
    const count= await addbtns.count();
    console.log(count);
    let n;
    for(let i=0; i<count;i++){
        await addbtns.nth(i).click();
        await page.waitForTimeout(1200); 
        const bubble= await page.locator('.css-1dcwhtz');
        const bubble_text= await page.locator('.css-1dcwhtz').innerText();
         console.log(`bubble text is ${bubble_text}`);
        n= parseInt(bubble_text);
        console.log(n);
        await expect(n).toBe(i+1);
        console.log("added "+ i+ " item");
    
    }
    
    console.log(n);
    console.log("added all");

   // await page.waitForTimeout(500);

    await page.screenshot({path: 'tests/screenshots/'+ 'withitem.png'});

    // getting total amount,UMRP, Savings amt
    const UMRP_text= await page.locator('.chakra-text.css-1mgkcoc').innerText();
    console.log(`UMRP is ${UMRP_text}`);
    const UMRP_price= UMRP_text.split(/\$/)[1].replace(/,/g, "");
    console.log(`UMRP_Price is ${UMRP_price}`);
    const UMRP= parseFloat(UMRP_price);
    console.log(`UMRP_Price is ${UMRP}`);
    const total_amt_text= await page.locator("//p[@class='chakra-text css-cwsfj6']").innerText();
    console.log(`amt after discount is ${total_amt_text}`);
    const total_price= total_amt_text.split(/\$/)[1].replace(/,/g, "");
    const total_amt= parseFloat(total_price);
    console.log(`total is ${total_price}`);

    const Savings_amt_text= await page.locator('p.chakra-text.css-1kvgpo5:visible').innerText();
    console.log(`Total Savings is ${Savings_amt_text}`);
    const Savings_amt_price= Savings_amt_text.split(/\$/)[1].replace(/,/g, "");
    const Savings= parseFloat(Savings_amt_price);
    console.log(`Savings is ${Savings}`);



    // getting price total from products on the page
const amtasstring= page.locator('.plp-item-price-line-1:visible');
const count1= await amtasstring.count();
let totalprice=0;
for(let x=0;x<count1;x++){

const textprice= await amtasstring.nth(x).innerText();
const price= textprice.split(/\$/)[1].replace(/,/g, "");
const arrprice= parseFloat(price);
console.log(arrprice);
totalprice= totalprice+ arrprice;
}

console.log(`price total from products on the page ${totalprice}`);

//promo logic calculations
let dis_rate;
switch(n){
    case 1: dis_rate=0.05;
    break;
    case 2: dis_rate=0.10;
    break;
    default: dis_rate=0.15;
    
}
 const final_price=Math.round(totalprice- (totalprice*dis_rate));
 
 console.log(final_price);

 const savings_calc=Math.round(totalprice*dis_rate);
 console.log(savings_calc);

 if(final_price==total_price && savings_calc==Savings)
 {
    console.log("logic is fine");
 }
 else
 {
    console.log("logic is not fine");
 }


});


test('accessories', async({page})=>{
    await page.goto('https://www.jennair.com/ventilation/all-ventilation.html?plp=%253AnewestProduct%253Acategory%253AHoodsandVentilation&plpView=list');
    await page.waitForTimeout(1400);
    const page_id= await page.locator('.plp-item-model-value').allTextContents();
    console.log(page_id);
    const clean_id=page_id.map(id=> id.trim());
    console.log(clean_id);
    const acc_excl=['W10756744', 'W10134193', 'UXI1200DYS', 'UVL6048JSS', 'UVL6036JSS']; 
    const acc_present= clean_id.filter(id=> acc_excl.includes(id));
    if(acc_present.length>0){
         console.log(`acc present ${acc_present}`);
    }
    else{
        console.log('not present');
    }
    
const amtasstring= page.locator('.plp-item-price-line-1:visible');
const count= await amtasstring.count();
let productData=[];
let totalprice=0;
for(let x=0;x<count;x++){

const textprice= await amtasstring.nth(x).innerText();
const price= textprice.split(/\$/)[1].replace(/,/g, "");
const arrprice= parseFloat(price);
console.log( `model is ${clean_id[x]} and price is ${price}`);
totalprice= totalprice+ arrprice;
productData.push({
            model: clean_id[x],
            price: arrprice
}
)}
console.log("final array is");
console.log(`total price ${totalprice}  `);
console.log(productData);

const acc_present1= productData.filter(id=> acc_excl.includes(id.model));
console.log(acc_present1);
let acc_add_price=0.00;
for(    let k=0; k<acc_present1.length; k++){
  acc_add_price= acc_add_price+ acc_present1[k].price;
}
console.log(acc_add_price);
const major_price= totalprice- acc_add_price;
console.log(`major products price only  exclufing accessories is ${major_price}`);
})