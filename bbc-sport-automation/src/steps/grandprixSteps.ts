import { Given, When, Then } from "@cucumber/cucumber";
import { HomePage } from "../pages/HomePage";
import { ResultsPage } from "../pages/ResultsPage";
import { expect } from "chai";

const homePage = new HomePage();
const resultsPage = new ResultsPage();

Given('I navigate to the BBC Sport website', async function () {
  await homePage.open();
});

When('I search for {string}', async function (searchTerm: string) {
  await homePage.search(searchTerm);
});

Then('I should see {string} in 1st place', async function (driverName: string) {
  const first = await resultsPage.getDriverByPosition(1);
  expect(first).to.contain(driverName);
});

Then('I should see {string} in 2nd place', async function (driverName: string) {
  const second = await resultsPage.getDriverByPosition(2);
  expect(second).to.contain(driverName);
});

Then('I should see {string} in 3rd place', async function (driverName: string) {
  const third = await resultsPage.getDriverByPosition(3);
  expect(third).to.contain(driverName);
});
