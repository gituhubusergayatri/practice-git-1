Feature: Testing the package drawer functionlities for logout user



Scenario Outline: verify saving package
Given user added a product to drawer
When user clicks save package cta, login modal should appear
Then user enter credentials and login
Then enter package name in modal and clicks on save
And verify the product is added to package



