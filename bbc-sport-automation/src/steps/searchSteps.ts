import { Given, When, Then } from "@cucumber/cucumber";
import { HomePage } from "../pages/HomePage";
import { SearchPage } from "../pages/SearchPage";
import { expect } from "chai";

const homePage = new HomePage();
const searchPage = new SearchPage();

Given('I navigate to the BBC Sport website', async function () {
  await homePage.open();
});

When('I search for {string}', async function (searchTerm: string) {
  await homePage.search(searchTerm);
});

Then('I should see at least {int} relevant results displayed', async function (minResults: number) {
  const count = await searchPage.getSearchResultsCount();
  expect(count).to.be.gte(minResults);
});
