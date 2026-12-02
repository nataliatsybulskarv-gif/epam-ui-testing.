Feature: Login

  Scenario: Successful login
    Given I am on the login page
    When I login with "tomsmith" and "SuperSecretPassword!"
    Then I should see message "You logged into a secure area!"

    Scenario Outline: Login with different credentials
    Given I am on the login page
    When I login with "<username>" and "<password>"
    Then I should see message "<message>"

    Examples:
      | username | password | message |
      | tomsmith | SuperSecretPassword! | You logged into a secure area! |
      | tomsmith | wrong | Your password is invalid! |
      | wrong | SuperSecretPassword! | Your username is invalid! |
