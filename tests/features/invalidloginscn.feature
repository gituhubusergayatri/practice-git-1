Feature: Testing the login funtionality using invalid credentials

Scenario: Validate the login without entering any values for username and password
Given user is on the homepage
When clicking the login btn
Then clicking the submit btn without entering any details
Then error popup should display

