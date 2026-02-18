const{test, expect} =require('@playwright/test')
const { request } = require('node:http')
test('getuser details', async({request})=>{

    const res= await request.get('https://reqres.in/api/users/2')
    {
        headers:{
             'Content-Type';'application/json'
        }
    }
    expect(res.status()).toBe(200);
    const jsonbodyresponse= await res.json();
    console.log(jsonbodyresponse);
    expect(jsonbodyresponse).toHave('Custom API Endpoints');
    
    

})