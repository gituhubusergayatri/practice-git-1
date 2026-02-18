Feature: login functionality Testing

Scenario: Testing login with valid credentials for Jennair
When i open the jennair site login modal by clicking login in header
And entering valid credentials username as "gayatrimbbs@gmail.com" and password as "Gayung$4"
Then clicking on login button
And verifies successfull login
