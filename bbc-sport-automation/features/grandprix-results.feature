Feature: Validate Grand Prix Results on BBC Sport

  Scenario: Verify top 3 finishers in the 2023 Las Vegas Grand Prix
    Given I navigate to the BBC Sport website
    When I search for "Las Vegas Grand Prix 2023 results"
    Then I should see "Max Verstappen" in 1st place
    And I should see "George Russell" in 2nd place
    And I should see "Sergio Perez" in 3rd place
