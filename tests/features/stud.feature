Feature:Testing the api for below student data
 
 Scenario: Adding a new student data into json server
 
 When I  send a post request method for creating a new student
 Then status code should be 201 And json response body should include firstName as "Sasank" And location as "Dubai"
 
Scenario: update the student data into Json server
 
When I send a put request method for updating the student data with ID value
Then status code should be 200 and updated json response body should include firstName as "Michael Iyer" And location as "Chennai"
 
Scenario: Get the student data from Json server
 
When I send a get request method for new student with ID value
Then status code should be for get 200
 
Scenario: Delete the student data from json server
When I send a delete request method student data should be deleted with id value/
Then status code should be for delete 200
 