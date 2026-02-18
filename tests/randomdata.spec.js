const{test, expect } = require('@playwright/test')
import{faker} from '@faker-js/faker'
import { request } from 'http'
import { DateTime } from 'luxon'

test('random data', async({request})=>{
    const fname=faker.person.firstName()
    const lname=faker.person.lastName()
    const price=faker.number.int()
    const checkin=DateTime.now().toFormat('yyyy-MM-dd')
    const checkout=DateTime.now().plus({day:2}).toFormat('yyyy-MM-dd')

    const res= await request.post('https://restful-booker.herokuapp.com/booking', {
        headers: {
 
        'Content-Type':'application/json'
        },

        data:
        {
            "firstname" : fname,
            "lastname" : lname,
            "totalprice" :price,
            "depositpaid" : true,
            "bookingdates" : 
            {
                "checkin" : checkin,
                 "checkout" : checkout
            },
           "additionalneeds" : "Breakfast"
        }
    })

    expect(res.status()).toBe(200);
    const jsonresponsebody= await res.json();
    console.log("json body is below");
    console.log(jsonresponsebody);
    expect(jsonresponsebody.booking).toHaveProperty("firstname", fname)




})