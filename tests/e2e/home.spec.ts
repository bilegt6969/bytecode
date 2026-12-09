import { expect, test } from '@playwright/test'

test('the hero editor renders what the student types', async ({ page }) => {
  await page.goto('/')
  const editor = page.getByLabel(/HTML код/)
  await editor.fill('<h1>Тест</h1>')
  const preview = page.frameLocator('iframe[title="Кодын үр дүн"]')
  await expect(preview.locator('h1')).toHaveText('Тест')
})

test('the preview never runs scripts', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel(/HTML код/).fill('<p id="x">a</p><script>document.getElementById("x").textContent="b"</script>')
  await expect(page.frameLocator('iframe[title="Кодын үр дүн"]').locator('#x')).toHaveText('a')
})

test('CSS toggles add declarations', async ({ page }) => {
  await page.goto('/')
  const round = page.getByRole('button', { name: 'Булан' })
  await expect(round).toHaveAttribute('aria-pressed', 'false')
  await round.click()
  await expect(round).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByText('border-radius', { exact: true })).toBeVisible()
})

test('the JavaScript demo counts clicks', async ({ page }) => {
  await page.goto('/')
  const button = page.getByRole('button', { name: 'Дар', exact: true })
  await button.click()
  await button.click()
  await expect(page.locator('output')).toHaveText('2')
})

test('curriculum tabs switch courses with the keyboard', async ({ page }) => {
  await page.goto('/')
  const html = page.getByRole('tab', { name: 'HTML' })
  await html.focus()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('tab', { name: 'CSS' })).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('tabpanel')).toContainText('CSS Бичиглэл')
})
