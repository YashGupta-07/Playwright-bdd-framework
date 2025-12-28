Feature: Login functionality on ExpandTesting

  Background:
    Given user is on login page

  @smoke @login
  Scenario: Successful login with valid credentials
    When user logs in with valid username and valid password
    Then user should be logged in successfully

 @sanity
  Scenario: Successful login with valid credentials (duplicate for parallel test)
    When user logs in with valid username and valid password
    Then user should be logged in successfully


  # Scenario: Login with invalid username
  #   When user logs in with invalid username and valid password
  #   Then error message should be displayed

  # Scenario: Login with invalid password
  #   When user logs in with valid username and invalid password
  #   Then error message should be displayed

  # Scenario: Login with both username and password invalid
  #   When user logs in with invalid username and invalid password
  #   Then error message should be displayed

  # Scenario: Login with empty username and password
  #   When user logs in with empty username and empty password
  #   Then error message should be displayed

  # Scenario: Logout after successful login
  #   When user logs in with valid username and valid password
  #   And user logs out
  #   Then user should be redirected to login page
