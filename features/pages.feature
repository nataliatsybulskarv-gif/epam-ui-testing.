Feature: Other pages

  Scenario: Home page opens
    Given I am on the home page
    Then I should see the page title "The Internet"
    And I should see a heading containing "Welcome"

  Scenario: Select a checkbox
    Given I am on the checkboxes page
    When I select the first checkbox
    Then the first checkbox should be selected

  Scenario: Add an element
    Given I am on the add remove page
    When I click the Add Element button
    Then a new element should appear
