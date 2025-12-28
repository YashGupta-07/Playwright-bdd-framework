Feature: Auth API

  @smoke
  Scenario: Login with valid credentials
    Given I prepare valid login payload
    When I send login request
    Then I should receive a 200 response
    And the token should be present

  @sanity
  Scenario: Login with invalid credentials
    Given I prepare invalid login payload
    When I send login request
    Then I should receive a 401 response
    And an error message should be returned
