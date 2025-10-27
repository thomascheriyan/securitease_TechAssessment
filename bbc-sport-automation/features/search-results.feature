Feature: Retrieve Search Results for Sport in 2023

  Scenario: Ensure at least 4 search results appear for "Sport in 2023"
    Given I navigate to the BBC Sport website
    When I search for "Sport in 2023"
    Then I should see at least 4 relevant results displayed
