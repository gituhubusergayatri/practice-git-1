Feature: Testing login functionality with multiple users
Scenario: Using valid credentials
Given user is on the login modal in different pages
When user enters valid username and password for multiple users
|username|password|
|gayatrimbbs@gmail.com|Gayung$4|
|gayatri_nagarajan_accenture@whirlpool.com|Whirlpool@123|
|gayatri_nagarajan_accenture+1@whirlpool.com|Gayung$41|
Then verify login is succesful and cloe browser
