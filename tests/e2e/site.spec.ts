import { expect, test } from '@playwright/test'

const pages = ['/', '/courses', '/courses/html', '/courses/python', '/courses/css/css-syntax', '/about-us', '/contact-us']

for (const path of pages) {
  test(`${path} renders without sideways scrolling`, async ({ page }) => {
    const res = await page.goto(path)
    expect(res?.status()).toBe(200)
    await expect(page.locator('h1')).toHaveCount(1)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBeLessThanOrEqual(0)
  })
}

test('old /cources links land on the new lesson', async ({ page }) => {
  await page.goto('/cources/css/css-syntax')
  await expect(page).toHaveURL(/\/courses\/css\/css-syntax$/)
  await page.goto('/cources/javascript/js-number')
  await expect(page).toHaveURL(/\/courses\/javascript$/)
})

test('unknown lessons return 404', async ({ page }) => {
  const res = await page.goto('/courses/css/not-a-lesson')
  expect(res?.status()).toBe(404)
})

test('examples load only after a click', async ({ page }) => {
  await page.goto('/courses/css/css-syntax')
  await expect(page.locator('iframe')).toHaveCount(0)
  await page.getByRole('button', { name: 'Жишээг ажиллуулах' }).first().click()
  await expect(page.locator('iframe')).toHaveCount(1)
})

test('lesson pager moves to the next lesson', async ({ page }) => {
  await page.goto('/courses/css/css-syntax')
  await page.getByRole('link', { name: /Дараагийн хичээл/ }).click()
  await expect(page).toHaveURL(/\/courses\/css\//)
  await expect(page).not.toHaveURL(/css-syntax$/)
})
