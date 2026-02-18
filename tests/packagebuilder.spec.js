const{test, expect}= require('@playwright/test');

test('logout_package_builder', async({page})=>{

    await page.goto('https://www.jennair.com/');
    await page.locator('#onetrust-accept-btn-handler').click();
    await page.getByRole('button', {name:'Package Builder'}).click();
    //clicking first indexed content card
    const content_cards= await page.locator('.css-1fr6uh3').first();
    await content_cards.click();
    //clicking random in ref_modal
    const ref_modal_count= await page.locator('.css-1ilm4b3').count();
    console.log(ref_modal_count);
    const randomindex= Math.floor(Math.random() * ref_modal_count);
    console.log(`randomindex is ${randomindex}`);
    const col_ref_modal= await page.locator('.css-1ilm4b3').nth(randomindex);
    await col_ref_modal.click();


})