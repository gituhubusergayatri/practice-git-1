import{test, expect} from '@playwright/test'
test.setTimeout(90000);
test('popup', async ({page}) =>{
      await page.goto('https://www.jennair.com/');
      await page.locator('#onetrust-accept-btn-handler').click();
      await page.locator('#content-block-3e182e023d').click();
      await page.getByRole('button', {name:'Log In'}).click();
       await page.locator('#field-24').fill('gayatrimbbs@gmail.com');
      await page.locator('#field-25').fill('Gayung$4');
      await page.getByRole('button', {name:'Log In'}).click();
      
      await expect(page).toHaveTitle('Saved Packages');
      await page.waitForTimeout(10000);
      const username= await page.locator('h2.chakra-heading.css-163sbr8').textContent(); 
      console.log("login successfull for "+username); 
      
      await page.getByRole('link', { name: 'Sign out' }).scrollIntoViewIfNeeded();
      await page.getByRole('link', { name: 'Sign out' }).click();
     // await page.locator('.chakra-link css-8zl087').scrollIntoViewIfNeeded();
        //await page.locator('.chakra-link css-8zl087').click();
          console.log("logout successfull");   
console.log("logout successfull");   
      
    });
