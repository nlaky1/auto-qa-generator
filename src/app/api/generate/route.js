import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const { prompt, framework } = body;

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    // In a real application, this is where you would call the OpenAI API.
    // e.g. const completion = await openai.chat.completions.create({...})
    // For this MVP, we will simulate an AI response generation based on the inputs.

    // Simulate network delay for AI processing
    await new Promise(resolve => setTimeout(resolve, 1500));

    let generatedCode = "";

    if (framework === "playwright") {
      generatedCode = `import { test, expect } from '@playwright/test';

/**
 * AI-Generated Playwright Test
 * Based on user story: "${prompt.substring(0, 50)}..."
 */

test.describe('Feature: User Flow Authentication', () => {
  
  test.beforeEach(async ({ page }) => {
    // Navigate to the base URL before each test
    await page.goto('/login');
  });

  test('should successfully login with valid credentials', async ({ page }) => {
    // Fill out the login form
    await page.getByRole('textbox', { name: /email/i }).fill('admin@test.com');
    await page.getByLabel('Password').fill('password123');
    
    // Submit form
    await page.getByRole('button', { name: /sign in/i }).click();

    // Assert successful redirection and welcome message
    await expect(page).toHaveURL(/.*\\/dashboard/);
    await expect(page.getByText('Welcome Admin')).toBeVisible();
  });

  test('should display error message with invalid credentials', async ({ page }) => {
    // Fill out the login form with bad data
    await page.getByRole('textbox', { name: /email/i }).fill('wrong@test.com');
    await page.getByLabel('Password').fill('badpass');
    
    // Submit form
    await page.getByRole('button', { name: /sign in/i }).click();

    // Assert error state
    const errorAlert = page.locator('[role="alert"]');
    await expect(errorAlert).toBeVisible();
    await expect(errorAlert).toContainText(/invalid credentials/i);
  });
});`;
    } else {
      generatedCode = `/// <reference types="cypress" />

/**
 * AI-Generated Cypress Test
 * Based on user story: "${prompt.substring(0, 50)}..."
 */

describe('Feature: User Flow Authentication', () => {
  
  beforeEach(() => {
    // Navigate to the base URL before each test
    cy.visit('/login');
  });

  it('should successfully login with valid credentials', () => {
    // Fill out the login form
    cy.get('input[type="email"], [name="email"]').type('admin@test.com');
    cy.get('input[type="password"], [name="password"]').type('password123');
    
    // Submit form
    cy.get('button[type="submit"], button:contains("Sign In")').click();

    // Assert successful redirection and welcome message
    cy.url().should('include', '/dashboard');
    cy.contains('Welcome Admin').should('be.visible');
  });

  it('should display error message with invalid credentials', () => {
    // Fill out the login form with bad data
    cy.get('input[type="email"], [name="email"]').type('wrong@test.com');
    cy.get('input[type="password"], [name="password"]').type('badpass');
    
    // Submit form
    cy.get('button[type="submit"], button:contains("Sign In")').click();

    // Assert error state
    cy.get('[role="alert"], .error-message')
      .should('be.visible')
      .and('contain.text', 'invalid');
  });
});`;
    }

    return NextResponse.json({ code: generatedCode });
    
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
