import { Page } from "playwright";

export class LoginPage {

  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Locators
  username = "#user-name";
  password = "#password";
  loginButton = "#login-button";

  // Navigate to Login Page
  async navigateToLoginPage() {
    await this.page.goto("https://www.saucedemo.com/");
  }

  // Enter Username
  async enterUsername(user: string) {
    await this.page.fill(this.username, user);
  }

  // Enter Password
  async enterPassword(pass: string) {
    await this.page.fill(this.password, pass);
  }

  // Click Login Button
  async clickLogin() {
    await this.page.click(this.loginButton);
  }

}