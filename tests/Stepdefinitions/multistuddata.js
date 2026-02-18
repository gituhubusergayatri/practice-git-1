const{ expect, request}= require('@playwright/test')
const{When, Then, And}=require('@cucumber/cucumber')

var response
 When('i create multiple student data with following details', async (dataTable)=> {  
           for(const testdata of dataTable.hashes())
           {
            const apirequest= await request.newContext();
            response= await apirequest.post('http://localhost:3000/users', {
                 headers:{
                   'content-Type':'application/json'
                         },
                 data:{
                
                     "name": testdata.firstname,
                    "location": testdata.location,
                    "phone":testdata.phone,
                     "courses": [
                          "Java",
                          "Selenium"
                              ]
                     }
            })
            const jsonresponsebody=  await response.json()

                    console.log('***** post request json response body ****')

                    console.log(jsonresponsebody)

           }
         });
 Then('the status code should be {int}', function (expstatuscode) {
         expect(response.status()).toBe(expstatuscode)
         });
        