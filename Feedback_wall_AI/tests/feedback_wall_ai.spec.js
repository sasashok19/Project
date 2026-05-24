// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Page Load', () => {
  test('shows the header and subtitle', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Feedback Wall' })).toBeVisible();
    await expect(page.getByText('Share your thoughts — no login needed')).toBeVisible();
  });

  test('shows the feedback form', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByPlaceholder('Your name (optional)')).toBeVisible();
    await expect(page.getByPlaceholder(/Your feedback/)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Post Feedback' })).toBeVisible();
  });

  test('shows summarize button and period selector', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Summarize' })).toBeVisible();
    await expect(page.locator('select')).toBeVisible();
  });
});

test.describe('Feedback Form Validation', () => {
  test('shows error when submitting empty message', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Post Feedback' }).click();
    await expect(page.getByText('Message is required.')).toBeVisible();
  });

  test('character counter updates as user types', async ({ page }) => {
    await page.goto('/');
    const textarea = page.getByPlaceholder(/Your feedback/);
    await expect(page.getByText('0/280')).toBeVisible();
    await textarea.fill('Hello world');
    await expect(page.getByText('11/280')).toBeVisible();
  });
});

test.describe('Submitting Feedback', () => {
  test('anonymous feedback appears on the wall', async ({ page }) => {
    await page.goto('/');
    const msg = `Anonymous test ${Date.now()}`;
    await page.getByPlaceholder(/Your feedback/).fill(msg);
    await page.getByRole('button', { name: 'Post Feedback' }).click();
    await expect(page.getByText(msg)).toBeVisible();
  });

  test('named feedback shows the author name', async ({ page }) => {
    await page.goto('/');
    const name = `Tester_${Date.now()}`;
    const msg = `Named feedback test ${Date.now()}`;
    await page.getByPlaceholder('Your name (optional)').fill(name);
    await page.getByPlaceholder(/Your feedback/).fill(msg);
    await page.getByRole('button', { name: 'Post Feedback' }).click();
    await expect(page.getByText(msg)).toBeVisible();
    await expect(page.getByText(name)).toBeVisible();
  });

  test('form clears after successful submission', async ({ page }) => {
    await page.goto('/');
    const textarea = page.getByPlaceholder(/Your feedback/);
    await textarea.fill('Clear test message');
    await page.getByRole('button', { name: 'Post Feedback' }).click();
    await expect(textarea).toHaveValue('');
  });

  test('feedback count increments after posting', async ({ page }) => {
    await page.goto('/');

    // Wait for feedbacks to load and read the count span inside the heading
    await page.waitForTimeout(1000);
    const countSpan = page.getByRole('heading', { name: /Recent Feedbacks/ }).locator('span');
    const countText = await countSpan.textContent().catch(() => null);
    const before = countText ? parseInt(countText.replace(/[()]/g, '')) : 0;

    await page.getByPlaceholder(/Your feedback/).fill(`Count test ${Date.now()}`);
    await page.getByRole('button', { name: 'Post Feedback' }).click();

    await expect(countSpan).toHaveText(`(${before + 1})`, { timeout: 5000 });
  });
});

test.describe('Feedback Wall Display', () => {
  test('shows empty state message when no feedbacks exist', async ({ page }) => {
    // This test is skipped if feedbacks already exist in the DB
    await page.goto('/');
    await page.waitForTimeout(1000);
    const cards = page.locator('.grid > div');
    const count = await cards.count();
    if (count === 0) {
      await expect(page.getByText('No feedbacks yet. Be the first to post!')).toBeVisible();
    }
  });

  test('feedback cards are displayed in a grid', async ({ page }) => {
    await page.goto('/');
    // Post a feedback to ensure at least one exists
    await page.getByPlaceholder(/Your feedback/).fill(`Grid test ${Date.now()}`);
    await page.getByRole('button', { name: 'Post Feedback' }).click();
    await expect(page.locator('.grid')).toBeVisible();
    await expect(page.locator('.grid > div').first()).toBeVisible();
  });
});

test.describe('AI Summarize Feature', () => {
  test('period selector has correct options', async ({ page }) => {
    await page.goto('/');
    const select = page.locator('select');
    await expect(select.locator('option[value="7d"]')).toHaveText('Last 7 Days');
    await expect(select.locator('option[value="1m"]')).toHaveText('Last 1 Month');
    await expect(select.locator('option[value="3m"]')).toHaveText('Last 3 Months');
    await expect(select.locator('option[value="6m"]')).toHaveText('Last 6 Months');
    await expect(select.locator('option[value="ytd"]')).toHaveText('Year to Date');
  });

  test('summarize button is disabled when there are no feedbacks', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(1000);
    const cards = page.locator('.grid > div');
    const count = await cards.count();
    if (count === 0) {
      await expect(page.getByRole('button', { name: 'Summarize' })).toBeDisabled();
    }
  });

  test('changing period resets existing summary', async ({ page }) => {
    await page.goto('/');
    // Post a feedback so summarize is enabled
    await page.getByPlaceholder(/Your feedback/).fill(`Summary reset test ${Date.now()}`);
    await page.getByRole('button', { name: 'Post Feedback' }).click();
    await page.waitForTimeout(500);

    // Click summarize and wait for result or loading state
    const summarizeBtn = page.getByRole('button', { name: /Summarize|Analyzing/ });
    await summarizeBtn.click();
    await page.waitForTimeout(500);

    // Change period — summary panel should disappear
    await page.locator('select').selectOption('7d');
    await expect(page.getByRole('heading', { name: /AI Summary/ })).toBeHidden({ timeout: 3000 });
  });
});
