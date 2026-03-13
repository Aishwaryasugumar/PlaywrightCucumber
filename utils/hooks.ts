import { Before, After } from "@cucumber/cucumber";
import { chromium } from "playwright";

Before(async function () {
  console.log("Test Started");
});

After(async function () {
  console.log("Test Finished");
});