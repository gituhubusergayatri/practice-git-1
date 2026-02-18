const{ expect, request}= require('@playwright/test')
const{When, Then, And}=require('@cucumber/cucumber')

When('I  send a post request method for creating a new student', async ()=> {
           
  apirequest = await request.newContext();
  response = await apirequest.post
         });

Then('status code should be {int} And json response body should include firstName as {string} And location as {string}', function (int, string, string2) {
        
         });
