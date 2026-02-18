const{test, expect} =require('@playwright/test')

const { request } = require('node:http')

test.describe.serial('student api test',()=> {
test('getstudents details', async({request})=>{

    res = await request.post('http://localhost:3000/users',{
        'Content-Type':'application/json'
    },
    data:
    {
         
      "name": "Gayatri",
      "location": "India",
      "phone": "8903544030",
      "courses": [
        "Java",
        "API Testing"
      ]
    
    }}

    expect(res.status()).toBe(201);
 
    const postjsonresponsebody= await res.json();
 
    console.log('... post response body is below .....')
 
    console.log(postjsonresponsebody);
});

