import { test, expect, Browser } from '@playwright/test';

let page; // global page variable

// Run once before all tests
test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto("https://www.amazon.in/");
});

// Test 1 - check URL
test("A-Open Browser", async () => {
    const URL = page.url();
    console.log("Current URL:", URL);
    expect(URL.toLowerCase()).toContain("amazon");
});

// Test 2 - search product
test("B-Search Product", async () => {
    await page.fill('#twotabsearchtextbox', 'laptop');
    await page.press('#twotabsearchtextbox', "Enter");

    // Wait for search results to load
    await page.waitForSelector('div.s-main-slot');

    const title = await page.title();
    console.log("Page Title:", title);
    expect(title.toLowerCase()).toContain("laptop");
});

// Close the page after all tests
test.afterAll(async () => {
    await page.close();
});
