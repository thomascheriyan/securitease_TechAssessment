import { By, until } from "selenium-webdriver";
import { BasePage } from "./BasePage";

export class ResultsPage extends BasePage {
  async getDriverByPosition(position: number): Promise<string> {
    const selector = By.css(`table tr:nth-child(${position + 1}) td:first-child`);
    const element = await this.driver.wait(until.elementLocated(selector), 8000);
    return element.getText();
  }
}
