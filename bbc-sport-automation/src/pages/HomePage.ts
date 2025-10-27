import { By, until } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  private searchButton = By.css('a[data-testid="search"]');
  private searchBox = By.css('input[type="search"]');

  async open() {
    await this.openUrl("https://www.bbc.com/sport");
  }

  async search(term: string) {
    await this.driver.wait(until.elementLocated(this.searchButton), 5000).click();
    const box = await this.driver.wait(until.elementLocated(this.searchBox), 5000);
    await box.sendKeys(term + "\n");
  }
}
