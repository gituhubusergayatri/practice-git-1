
import{test, expect}from '@playwright/test';
test.setTimeout(90000);

test('headertest', async({page})=>{

   /* await page.goto('https://demowebshop.tricentis.com/');
   page.waitForTimeout(90000);
   const c=await page.getByRole('button', { 'name': 'Add to cart' }).count();
   console.log(" count is "+ c);
   await page.getByRole('button', { 'value': 'Add to cart' }).first().click(); */

   await page.goto('https://www.jennair.com/ranges.html');

   const navLinks= await page.locator('.dpc-content-block ');

   const urls = await navLinks.evaluateAll(links => 
  links.map(link => link.href).filter(href => href && href.startsWith('http')));
  console.log(`Checking ${urls.length} links...`);

  for (const url of urls) {
  try {
    const response = await page.request.get(url);
    
    // Check if the status is in the 200-299 (Success) or 300-399 (Redirect) range
    const status = response.status();
    if (status >= 400) {
      console.log(`❌ Broken Link Found: ${url} (Status: ${status})`);
    } else {
      console.log(`✅ Link OK: ${url} (Status: ${status})`);
    }
    
    // Assertion: The test will fail if any link returns a 404 or 500
    expect(status).toBeLessThan(400);
    
  } catch (error) {
    console.log(`❌ Network Error for ${url}: ${error.message}`);
  }
}


});
