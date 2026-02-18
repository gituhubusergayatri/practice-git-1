Feature: datadriven technique for api Testing
Scenario Outline: creating multiple studentdata using datadriven technique into json server
When i sending post request to json server with multiple data

"""
{

    "name": "fname",
    "location": "loc",
    "phone": "ph",
    "courses": [
      "Java",
      "Selenium"
    ]
  }

"""

Then post request body status code should be 201

And json response body should have 
