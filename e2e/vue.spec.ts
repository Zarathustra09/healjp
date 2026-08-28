import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  // The dome gallery idle-drifts continuously unless reduced motion is
  // requested, which means its tiles never register as "stable" for
  // Playwright's default actionability checks. Real clicks land wherever
  // the pointer is regardless of motion, but the test browser needs a
  // settled target — and idle drift is already disabled under this same
  // media query in the app itself, so this matches real behavior for users
  // with that preference set.
  await page.emulateMedia({ reducedMotion: 'reduce' })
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

test('Selected Work renders a dome of project screenshots', async ({ page }) => {
  await page.getByLabel('Sections').first().getByRole('button', { name: 'Selected Work' }).click()
  const tiles = page.locator('#panel-work .dome-tile')
  await expect(tiles.first()).toBeVisible()
  await expect(tiles).not.toHaveCount(0)
  const count = await tiles.count()
  expect(count).toBeGreaterThan(10)

  const image = page.locator('#panel-work .dome-tile img').first()
  await expect(image).toHaveAttribute('src', /^\/assets\/img\/projects\//)
})

test('picking a different project re-fills the dome', async ({ page }) => {
  await page.getByLabel('Sections').first().getByRole('button', { name: 'Selected Work' }).click()
  const image = page.locator('#panel-work .dome-tile img').first()
  await expect(image).toHaveAttribute('src', /\/assets\/img\/projects\/alberto\//)

  await page.getByRole('button', { name: /SaktoSpace/ }).click()
  await expect(image).toHaveAttribute('src', /\/assets\/img\/projects\/saktospace\//)
})

test('dragging the dome rotates it', async ({ page }) => {
  await page.getByLabel('Sections').first().getByRole('button', { name: 'Selected Work' }).click()
  const sphere = page.locator('#panel-work .dome-sphere')
  const before = await sphere.evaluate((el) => (el as HTMLElement).style.getPropertyValue('--ry'))

  const viewport = page.locator('#panel-work .dome-viewport')
  const box = await viewport.boundingBox()
  if (!box) throw new Error('dome viewport not found')
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width / 2 - 100, box.y + box.height / 2, { steps: 10 })
  await page.mouse.up()

  await expect
    .poll(() => sphere.evaluate((el) => (el as HTMLElement).style.getPropertyValue('--ry')))
    .not.toBe(before)
})

test('clicking a tile opens an enlarged view, Escape closes it', async ({ page }) => {
  await page.getByLabel('Sections').first().getByRole('button', { name: 'Selected Work' }).click()
  const lightbox = page.locator('.fixed.inset-0.z-50')

  const firstTile = page.locator('#panel-work .dome-tile button').first()
  const tileLabel = (await firstTile.getAttribute('aria-label')) ?? ''
  const shotTitle = tileLabel.replace(/^View /, '')

  await firstTile.click()
  await expect(lightbox).toBeVisible()
  await expect(lightbox.getByText(shotTitle, { exact: true })).toBeVisible()

  await page.keyboard.press('Escape')
  await expect(lightbox).not.toBeVisible()
})

test('a project with no screenshots renders a typographic card', async ({ page }) => {
  await page.getByLabel('Sections').first().getByRole('button', { name: 'Selected Work' }).click()
  await page.getByRole('button', { name: /Netsworks/ }).click()

  await expect(page.getByRole('heading', { name: 'Netsworks Inc.' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Visit live site' })).toHaveAttribute(
    'href',
    'https://netsworksinc.com',
  )
})
