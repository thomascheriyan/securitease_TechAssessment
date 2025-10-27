import { Builder, By, until, WebDriver } from "selenium-webdriver";
import * as chrome from "selenium-webdriver/chrome";

export class BasePage {
  protected driver: WebDriver;

  constructor() {
    const options = new chrome.Options();
    // Visible Chrome on macOS
    this.driver = new Builder().forBrowser("chrome").setChromeOptions(options).build();
  }

  async openUrl(url: string) {
    await this.driver.get(url);
  }

  async quit() {
    await this.driver.quit();
  }
}
