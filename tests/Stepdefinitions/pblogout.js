
import {test, expect, chromium} from '@playwright/test';
import { Given, When, Then, setDefaultTimeout} from '@cucumber/cucumber';
import { Package_drawerobjects } from '../pages/pb_objects.js';
setDefaultTimeout(90000);
let browser,context,page;
         Given('user added a product to drawer', async function () {
           browser=await chromium.launch({headless:false});
           context= await browser.newContext();
           page= await context.newPage();
           await page.goto('https://www.jennair.com/refrigeration/columns/all-column-refrigerators-freezers.html?plp=%253AnewestProduct%253Acategory%253ARefrigerationColumns&plpView=list');
           this.pbobj = new Package_drawerobjects(page); 
           await page.locator('#onetrust-accept-btn-handler').click();
           await this.pbobj.drawer();
           const items_count= await this.pbobj.bubble_text.innerText();
         }); 

   
         When('user clicks save package cta, login modal should appear', async function () {
           await this.pbobj.save_package_button.click();

         });

  
         Then('user enter credentials and login', async function () {
           await this.pbobj.login_id("gayatrimbbs@gmail.com","Gayung$4");
           await this.pbobj.clicking();
         });

  
         Then('enter package name in modal and clicks on save', async function () {
           await this.pbobj.package_name('pack1');
           await this.pbobj.save();

         });

 

         Then('verify the product is added to package', async function () {
          const items_count_added= await this.pbobj.bubble_text.innertext();
          if(items_count_added==items_count){
            console.log('Items got added correctly to the package');
          }
         });
