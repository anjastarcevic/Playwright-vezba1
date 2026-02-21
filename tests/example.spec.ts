import { test, expect } from '@playwright/test'

test.skip("Simple test", async ({page}) => {
    await page.goto("https://www.google.com")
    const googleLogo = await page.locator("id")
    await expect(googleLogo).toBeVisible
})



test("Inputs", async ({page}) => {
    await page.goto("https://practice.expandtesting.com/login")
    await page.fill("#username", "practice")
    await page.fill("#password", "SuperSecretPassword!")
    await page.click("#submit-login")
    const loginMessage = await page.locator("h1")
    const logoutButton = await page.locator("text=Logout")
    await expect(loginMessage).toContainText("Secure Area page")
    await expect(logoutButton).toBeVisible
})