Feature: passing multiple studuent data
Scenario: Testing multiple student data in api Testing
When i create multiple student data with following details

|firstname|location|phone|
|Sasank|Chennai|89328378|
|Venkatraman|chennai|98283773|
|Ajay|Bangalore|98777388|

Then the status code should be 201
