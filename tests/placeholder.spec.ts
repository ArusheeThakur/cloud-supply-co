import { expect, test } from '@playwright/test'

test('renders the production build at the GitHub Pages base path', async ({ page }) => {
  const response = await page.goto('./')

  expect(response?.status()).toBe(200)
  await expect(page.getByRole('heading', { name: 'Cloud Supply Co.' })).toBeVisible()
  await expect(page.getByText('Weather, delivered.')).toBeVisible()
})
