import { By, until } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class SearchPage extends BasePage {
  private results = By.css("li[data-testid='lister-item']");

  async getSearchResultsCount(): Promise<number> {
    const elements = await this.driver.findElements(this.results);
    return elements.length;
  }
}
