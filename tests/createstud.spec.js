import { test, expect } from '@playwright/test';
 
test.describe.serial('student api test', () => {
 
  test('get students details', async ({ request }) => {
 
    const response = await request.post('http://localhost:3000/users', {
      headers: {
        "Content-Type": "application/json"
      },
      data: {
        "name": "Gayatri",
        "location": "India",
        "phone": "8903544030",
        "courses": [
          "Java",
          "API Testing"
        ]
      }
    });
 
    console.log(await response.json());
    expect(response.status()).toBe(201);
 
  });
 
});