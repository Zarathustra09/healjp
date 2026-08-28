import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.waitForSelector('[aria-label="Website is loading"]', {
    state: 'detached',
    timeout: 10000,
  })
})

test('shows the intro panel with the hero name', async ({ page }) => {
  await expect(page.getByText('Joshua Pardo', { exact: true })).toBeVisible()
})

test('nav pill exposes the four section buttons', async ({ page }) => {
  const nav = page.getByLabel('Sections').first()
  await expect(nav.getByRole('button', { name: 'Web Development' })).toBeVisible()
  await expect(nav.getByRole('button', { name: 'Selected Work' })).toBeVisible()
  await expect(nav.getByRole('button', { name: 'About' })).toBeVisible()
  await expect(nav.getByRole('button', { name: 'Contact' })).toBeVisible()
})

test('clicking About activates the about panel', async ({ page }) => {
  await page.getByLabel('Sections').first().getByRole('button', { name: 'About' }).click()
  const aboutHeading = page.getByRole('heading', { name: 'Code, curiosity, and the long way round' })
  await expect(aboutHeading).toBeVisible()
  await expect(page.locator('#panel-intro')).toHaveAttribute('aria-hidden', 'true')
})

test('ArrowDown advances to the next panel', async ({ page }) => {
  await page.keyboard.press('ArrowDown')
  await expect(
    page.getByRole('heading', { name: 'Digital solutions with substance' }),
  ).toBeVisible()
})

test('unknown routes render the 404 view', async ({ page }) => {
  await page.goto('/this-does-not-exist')
  await expect(page.getByText('404')).toBeVisible()
})
