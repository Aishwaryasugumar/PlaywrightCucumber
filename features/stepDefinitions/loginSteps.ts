import { Given, When, Then } from "@cucumber/cucumber";
import { chromium, Browser, Page } from "playwright";
import {LoginPage} from "../../pages/loginPage"
import { log } from "console";
let browser: Browser;
let page: Page;

Given("User navigates to login page", async function () {
  browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  page = await context.newPage();
  await page.goto("https://www.saucedemo.com/");
});

When("User enters username and password", async function () {
  //await page.fill("#username", "testuser");
  //await page.fill("#password", "password123");
  //await page.click("#login");
  const login=new LoginPage(page)
  login.enterUsername("standard_user")
  login.enterPassword("secret_sauce")
  login.clickLogin()
  console.log("code is completed");
  
});