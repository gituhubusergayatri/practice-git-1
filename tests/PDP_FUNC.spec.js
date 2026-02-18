const {test, expect}= require('@playwright/test');
const { type } = require('os');
const path = require('path');

test.skip('PDP_Functionalities', async({page})=>{

    await page.goto('https://www.jennair.com/refrigeration/columns/column-freezers/p.24-panel-ready-built-in-column-freezer,-left-swing.jbzfl24igx.html?');
    const product_name= await page.locator("#dynamic-text-fe4869c6c8").innerText();
    console.log(`product name is ${product_name}`);
    const p= product_name.toLowerCase().trim();

    const page_title= await page.title();
    console.log(`full title is ${page_title}`);
    

    const title= page_title.split(/\|/)[0];
    
     console.log(`split title is ${title}`);
     
     const p1= title.toLowerCase().trim();
    if( p === p1)
    {
        console.log("same");
    }
    else{
        console.log("different");
    }






});

test.skip('details_section_vi', async({page})=>{
    test.setTimeout(90000);
     await page.goto('https://www.jennair.com/refrigeration/columns/column-freezers/p.24-panel-ready-built-in-column-freezer,-left-swing.jbzfl24igx.html?');
     await page.locator('#onetrust-accept-btn-handler').click();
     await page.locator('#textline-a0bd631804').click();
     await expect(page).toHaveTitle('Virtual Consult | JennAir');
     await page.waitForTimeout(10000);
     await page.screenshot({path:'tests/screenshots/' + 'virtual consult.png', fullPage:true});
     


});

test.skip('details_section_wtobuy', async({page})=>{

    await page.goto('https://www.jennair.com/refrigeration/columns/column-freezers/p.24-panel-ready-built-in-column-freezer,-left-swing.jbzfl24igx.html?');
    await page.locator('#onetrust-accept-btn-handler').click();
    const wtobuy= await page.locator('#textline-920e5edd17');
    const wtobuy_section= await page.locator('#textline-f905e7a047');
    await wtobuy.click();
    await expect(wtobuy_section).toBeInViewport();
    await page.screenshot({path: 'tests/screenshots/'+ 'wtobuysection.png'});


});

test.skip('details_section_share', async({page})=>{

    await page.goto('https://www.jennair.com/refrigeration/columns/column-freezers/p.24-panel-ready-built-in-column-freezer,-left-swing.jbzfl24igx.html?');
    await page.locator('#onetrust-accept-btn-handler').click();
    const share= await page.locator('#textline-70820024c7');

    await share.click();
    page.on('dialog', async mydialogue=>{
        await expect(mydialogue.type()).toContain('alert');
        await expect(mydialogue.message()).toContain('Link Copied to Clipboard');
    })
    await page.screenshot({path:'tests/screenshots/'+ 'share.png'});
});

test.skip('Quickdetails_sec', async({page})=>{
    await page.goto('https://www.jennair.com/refrigeration/columns/column-freezers/p.24-panel-ready-built-in-column-freezer,-left-swing.jbzfl24igx.html?');
    await page.locator('#onetrust-accept-btn-handler').click();
    await page.locator('#textline-c63510d1fe').scrollIntoViewIfNeeded();
    //quicklinks CTA's
    const Qc_features= await page.locator('#textline-a8b0f72102');
    const Qc_Resources= await page.locator('#textline-32f4a8f8e3');
    const Qc_Specifications= await page.locator('#textline-5c82564c6a');
    const Qc_Accessories= await page.locator('#textline-35b95137b4');

    //sections text locators
    const feature_sec= await page.locator('#textline-abd67c916c');
    const Resources_sec= await page.locator('#textline-8274f8c3c7');
    const Specifications_sec= await page.locator('#textline-f821d84915');
    const Accessories_sec= await page.locator('.product-accessories-v3-container--title');

    await Qc_features.click();
    await expect(feature_sec).toBeInViewport();
    await page.screenshot({path:'tests/screenshots/'+ 'qc_feature.png'});

    await Qc_Resources.click();
    await expect(Resources_sec).toBeInViewport();
    await page.screenshot({path:'tests/screenshots/'+ 'Qc_Resources.png'});

    await Qc_Specifications.click();
    await expect(Specifications_sec).toBeInViewport();
    await page.screenshot({path:'tests/screenshots/'+ 'Qc_Specifications.png'});

    await Qc_Accessories.click();
    await expect(Accessories_sec).toBeInViewport();
    await page.screenshot({path:'tests/screenshots/'+ 'Qc_Accessories.png'});


})

test.skip('feature_section', async({page})=>{
    await page.goto('https://www.jennair.com/custom-cooktops/custom-gas-cooktops/p.custom-15%E2%80%9D-2-burner-gas-cooktop.jgc3215gs.html?');
    await page.locator('#onetrust-accept-btn-handler').click();
    const Qc_features= await page.locator('#textline-a8b0f72102');
    await Qc_features.click();

    const learn_more_cta= page.getByRole('link', {name:'Learn More',visible:true});
    const count= await learn_more_cta.count();
    console.log(count);
    
    for( let x=0; x<count;x++){
    const current_btn = await learn_more_cta.nth(x);
    while( !(await current_btn.isVisible()))
    {
        const rightarrow= await page.locator('#button-4ca37b316d');
        await rightarrow.click();
        await page.screenshot({path:'tests/screenshots/'+ `arr ${x}.png`});
    }
    
    await current_btn.click();
    await page.waitForTimeout(1000);
    await page.screenshot({path:'tests/screenshots/'+ `fe ${x}.png`});
    const src= page.locator('.dpc-content-block border-box.dpc-pdp-features-list__item--img').getAttribute('data-src');
    console.log(src);
    if(src!== ""){
    await expect(src).not.toBeNull();
    console.log(`image ${x}`);
    const close= page.getByRole('button', {name: 'Close'});
    await close.click();
    await expect(close).toBeHidden();
    }
    else{
    await expect(current_btn).toHaveAttribute('data-src', /.+/, { timeout: 10000 });
    await expect(src).toBeNull();
    console.log(`no image ${x}`);
    const close= page.getByRole('button', {name: 'Close'});
    await close.click();
    await expect(close).toBeHidden();
    }
    }


});


test.skip('doc', async({page})=>{
    
    await page.goto('https://www.jennair.com/custom-cooktops/custom-gas-cooktops/p.custom-15%E2%80%9D-2-burner-gas-cooktop.jgc3215gs.html?');

    await page.locator('#onetrust-accept-btn-handler').click();
    const Qc_Resources= await page.locator('#textline-32f4a8f8e3');
     await Qc_Resources.click();
    const doc_container= await page.locator('#documents-container-dbaf499687');
    
    const docs= doc_container.locator('.dpc-pdp-resources__document');
    
    const count= await docs.count();
    console.log(count);
    for(let i=0;i<count;i++){
        const name=await docs.nth(i).innerText();
        const trim_name= name.split('\n')[0].trim();
        console.log(trim_name);
        await docs.nth(i).hover();
        const download_cta= await docs.nth(i).getByRole('link');
        //const downloadPromise = page.waitForEvent('download');
        await download_cta.click();
        await page.waitForTimeout(1000);
        //const download = await downloadPromise;
        //await page.screenshot({path:'tests/screenshots/'+ `fe ${x}.png`});
        await page.screenshot({path:'tests/screenshots/'+ `down ${i}.png`});
       //await download.saveAS('./downloads/'+ download.suggestedFilename())

    }
})

test.skip('addl_feat', async({page})=>{
    await page.goto('https://www.jennair.com/custom-cooktops/custom-gas-cooktops/p.custom-15%E2%80%9D-2-burner-gas-cooktop.jgc3215gs.html?');

    await page.locator('#onetrust-accept-btn-handler').click();

    const addl_feat_cta= page.locator('#button-c73d26530e:visible');
    addl_feat_cta.click();
    if(await addl_feat_cta.isVisible){
        addl_feat_cta.click();
        await page.screenshot({path:'tests/screenshots/'+ 'addl_feat.png'});
    }
    else
    {
        console.log("No Additional features");
    }

})

test('specs', async({page})=>{
     await page.goto('https://www.jennair.com/custom-cooktops/custom-gas-cooktops/p.custom-15%E2%80%9D-2-burner-gas-cooktop.jgc3215gs.html?');

    await page.locator('#onetrust-accept-btn-handler').click();
    const first_spec= await page.locator('.dpc-pdp-specs-accordion__title').first().innerText();
    await expect(first_spec).toBe('Dimensions');

    const certification= page.locator(':text("Certifications")');

    await certification.click();

    const prop_65= page.locator("//div[normalize-space()='Prop 65']").innerText();
    console.log(prop_65);
    
    
   // await expect(Text).toHaveText("CALIFORNIA RESIDENTS ONLY - WARNING: Cancer and Reproductive Harm - www.P65Warnings.ca.gov.");


})