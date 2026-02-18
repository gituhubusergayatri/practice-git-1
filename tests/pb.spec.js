//const {test, expect}= require('@playwright/test');
//import { format } from 'path';
import{test, expect} from '@playwright/test';
import { When } from '@cucumber/cucumber';
test.setTimeout(90000);

//const{ Package_drawerobjects } = require('../pages/pb_objects.js');
import{ Package_drawerobjects } from './pages/pb_objects';
//import { dwsloginpageobjects } from '../pages/dwsloginobjects.js';

test('Package_drawer', async({page})=>{

    await page.goto('https://www.jennair.com/refrigeration/columns/all-column-refrigerators-freezers.html?plp=%253AnewestProduct%253Acategory%253ARefrigerationColumns&plpView=list');
    await page.locator('#onetrust-accept-btn-handler').click();
    const addbtn= page.locator('.add-to-package-cta__text').first();
    await addbtn.click();
    console.log("added");
    await page.waitForTimeout(1000);
    const Pb = new Package_drawerobjects(page);
   // await Pb.options_cta.click()
    
   
    //await page.getByRole('link', {name:'Package Details'}).click();
    //await page.getByText('Save Package').click();
    const opt= page.locator('#menu-button-33');
    await opt.click();
   
   // await opt.locator('div').nth(1);
    //page.waitForTimeout(2000);
    //await page.locator("//div[normalize-space()='Share']").click();
     
    await page.locator('button').filter({ hasText: 'Clear All' }).last().click();


    //clear all modal
    //clear all
    /* const cancel=page.locator('.chakra-button css-1vzb30b'); */
    /* const clear_all= page.getByRole('button', {name: 'Clear all'}); */
    /* const close=page.locator('.chakra-button css-wvngq7'); */

    /* await clear_all.click(); */
    /* const check=page.getByText('Any 1 - Save 5%', { exact: true }); */
    /* await expect(check).toBeVisible(); */

    //cancel
    const cancel=page.locator("button[class='chakra-button css-1vzb30b']");
    const bubble_text= await page.locator('.css-1dcwhtz').innerText();
    console.log(`bubble text is ${bubble_text}`);
    await cancel.click();
    const bubble_text_2=await page.locator('.css-1dcwhtz').innerText();
    console.log(bubble_text_2);

    await Pb.save_package_button.click();
    //await Pb.login_id("gayatrimbbs@gmail.com","Gayung$4");
    await page.locator('input.chakra-input.css-40ut5a').nth(0).fill('gayatrimbbs@gmail.com');
    await page.locator('input.chakra-input.css-40ut5a').nth(1).fill('Gayung$4');
    await page.getByRole('button', {name:'Log In'}).click();
    const p= page.locator('.chakra-form-control css-zltyt5');
    await p.fill('pack1');
    await page.locator('.css-1hmvte8').nth(1).click();
    
})

