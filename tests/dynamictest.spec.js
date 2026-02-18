const{test,expect}=require('@playwright/test')

 const jsonbody= require('../tests/Payloadbody/dynamic.json')

 import {strinFormat} from '../common'

 test('Dynamic payload json body',async({request})=>{


      const Dynamicjsonbody=  strinFormat(JSON.stringify(jsonbody),"Pavitra","India","929828234")
 
          const res= await  request.post('http://localhost:3000/users', {

                    headers: {

                           'Content-Type':'application/json'
                    },

                    data:  Dynamicjsonbody
               })
 
                 expect(res.status()).toBe(201);

                const jsonresponsebody=  await res.json();
 
                  console.log(jsonresponsebody);

    })
