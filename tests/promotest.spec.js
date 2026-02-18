const{test, expect}= require('@playwright/test');
test.setTimeout(90000);

test('accessories', async({page})=>{
    await page.goto('https://www.jennair.com/parts-and-accessories/refrigerator-parts-and-accessories.html?plp=%253AnewestProduct%253Acategory%253APartsAccessoriesRefrigeratorPartsandAccessories%253Acategory%253APartsAccessoriesRefrigeratorPartsandAccessoriesBuilt-inRefrigerationAccessories%253Acategory%253APartsAccessoriesRefrigeratorPartsandAccessoriesColumnAccessories&plpView=list');
    await page.locator('#onetrust-accept-btn-handler').click();
    await page.waitForTimeout(1400);

    //opening full page
   /*  await page.getByRole('button', {name:'Load More'}).scrollIntoViewIfNeeded();
      const loadmorecta= page.getByRole('button', {name:'Load More'});
      const itembox= page.locator('.plp-item-box');
while( await loadmorecta.isVisible() && await loadmorecta.isEnabled())
{
    const loader = page.locator('.plp-loading');
    await loadmorecta.click({ force: true });
    await loader.waitFor({ state: 'hidden', timeout: 10000 });
} */
    const page_id= await page.locator('.plp-item-model-value').allTextContents();
    console.log(page_id);
    const clean_id=page_id.map(id=> id.trim());
    console.log(clean_id);
    const acc_excl=['W10756744', 'W10134193', 'UXI1200DYS', 'UVL6048JSS', 'UVL6036JSS', 'W10663565', 'W10663564', 'W10663562']; 
    /* const acc_present= clean_id.filter(id=> acc_excl.includes(id));
    if(acc_present.length>0){
         console.log(`acc present ${acc_present}`);
    }
    else{
        console.log('not present');
    }
     */
const amtasstring= page.locator('.plp-item-price-line-1:visible');
const count1= await amtasstring.count();
let productData=[];
let totalprice=0;
for(let x=0;x<count1;x++){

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
console.log(`total price ${totalprice}  `);
console.log("final array is");

console.log(productData);

const acc_present1= productData.filter(id=> acc_excl.includes(id.model));
console.log("acc array is");
console.log(acc_present1);
let acc_add_price=0.00;
for(    let k=0; k<acc_present1.length; k++){
  acc_add_price= Math.round(acc_add_price+ acc_present1[k].price);
}
const count_n_less_acc= acc_present1.length;
const final_n_count=count_n_less_acc+1;
console.log(`count of major appl ${final_n_count}`);
console.log(acc_add_price);
const major_price= Math.round(totalprice- acc_add_price);
console.log(`major products price only  exclufing accessories is ${major_price}`);

//promo logic calculations
let dis_rate;
switch(final_n_count){
    case 1: dis_rate=0.05;
    break;
    case 2: dis_rate=0.10;
    break;
    default: dis_rate=0.15;
    
}
 const final_price=Math.round(major_price- (major_price*dis_rate));
 console.log('finalprice after discount from page')
 console.log(final_price);
 const final_amount= Math.round( final_price+acc_add_price);
 console.log('total amt +accessories');
console.log(final_amount);
 const savings_calc=Math.round(major_price*dis_rate);
 
 console.log('savings after discount from page')
 console.log(savings_calc);

//clicking add to package
await page.getByRole('button', {name:'Package Builder'}).click();
    await page.screenshot({path: 'tests/screenshots/'+ 'withoutitem.png', fullPage:true});
    
    const addbtns= page.locator('.add-to-package-cta__text');
    
    const count= await addbtns.count();
    console.log(count);
    await page.locator('.add-to-package-cta__text').first().click();
    await page.waitForTimeout(1500);
    let n;
    for(let i=1; i<count;i++){
        await addbtns.nth(i).click();
        await page.waitForTimeout(2000); 
        const bubble= await page.locator('.css-1dcwhtz');
        const bubble_text=  await bubble.innerText();
        console.log(`bubble text is ${bubble_text}`);
        n= parseInt(bubble_text);
        console.log(`bubble count is ${n}`);
        await page.waitForTimeout(2000); 
        expect(n).toBe(i+1);
        console.log("added "+ i+ " item");
    
    }
    
    console.log(n);
    console.log("added all");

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

    //validation 
    if(final_amount==total_price && Savings==savings_calc)
    {
        console.log("promo logic is correct")
    }
    else{
        console.log("promo logic is incorrect")
    }


})