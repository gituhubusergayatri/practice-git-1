const{test, expect} =require('@playwright/test');
const { request } = require('http');

test.describe.serial('students api', () =>
{
    test ('create new stuc', async({request}) =>{
        const res= await request.get('http://localhost:3000/users', {

         headers:{
         'content-Type':'application/json'
         },
         data:{
            "name": "Nagarajan",
            "location": "AMERICA",
            "phone": "8903544030",
            "courses": 
            [
            "Java",
            "API Testing"
            ]
         }   
        });

        expect(res.status().toBe(201));
        const jsonresponsebody= await res.json();
        console.log("the response added newly is "+ jsonresponsebody);

    });
});