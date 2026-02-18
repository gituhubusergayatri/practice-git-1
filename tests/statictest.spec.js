const{test,expect}=require('@playwright/test')

const apirequestbody= require('../tests/Payloadbody/static.json')

 test('create a student',async({request})=>{

     const res= await  request.post('http://localhost:3000/users',{


               headers: {

                   'Content-Type':'application/json'
               },

               data:apirequestbody 
         
               
           })


        expect(res.status()).toBe(201);

        const jsonresponsebody= await res.json();

        console.log(jsonresponsebody);

        expect(jsonresponsebody).toHaveProperty('name', "Savitri");
        
          
            
 })
