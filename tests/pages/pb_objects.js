//const {expect} = require("@playwright/test");
import { th } from "@faker-js/faker";
import { expect } from "@playwright/test";

 export class Package_drawerobjects{

    constructor(page){
        this.page=page;
        //package drawer objects
        this.package_details_button= page.getByRole('link', {name:'Package Details'});
        this.save_package_button= page.getByText('Save Package');
        this.options_cta=page.locator('#menu-button-33');

        this.pb= page.getByRole('button', {name:'Package Builder'});
    
        this.addbtn= page.locator('.add-to-package-cta__text');

        this.package_name_input= page.locator('#chakra-modal--body-1');
        this.save_btn=page.locator('.css-1hmvte8').nth(1);
        this.bubble_text= page.locator('.css-1dcwhtz');

        //login modal fields objects
        this.email_input=page.locator('input.chakra-input.css-40ut5a').nth(0);
        this.password_input=page.locator('input.chakra-input.css-40ut5a').nth(1);
        this.login_button= page.getByRole('button', {name:'Log In'});

    }

    async login_id(email,pwd){
            await this.email_input.fill(email);
            await this.password_input.fill(pwd);
        }
     async clicking(){
         await this.login_button.click();
     }   
    async drawer(){
        await this.pb.click();
        await this.addbtn.first().click();
        
    }
    async package_name(pname){
        await this.package_name_input.fill(pname)

    }
    async save(){
        await this.save_btn.click();
    }
}
//module.exports = {Package_drawerobjects};