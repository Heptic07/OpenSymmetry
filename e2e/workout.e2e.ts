import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

for (const width of [320, 1280]) {
  test(`workout, reload, history and accessibility at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')
    async function checkScreen() {
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
      const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
      expect(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }))).toEqual([])
    }
    await checkScreen()
    await page.keyboard.press('Tab')
    await expect(page.getByRole('button', { name: 'Today', exact: true })).toBeFocused()
    await page.getByRole('button', { name: 'Start workout', exact: true }).click()
    await page.getByRole('spinbutton', { name: 'Set 1 load' }).fill('25')
    await page.getByRole('button', { name: 'Complete set 1' }).click()
    await checkScreen()
    await page.reload()
    await expect(page.getByRole('spinbutton', { name: 'Set 1 load' })).toHaveValue('25')
    await page.getByRole('button', { name: 'Finish' }).click()
    await expect(page.getByText('1 completed')).toBeVisible()
    await page.reload()
    await page.getByRole('button', { name: 'History', exact: true }).click()
    await expect(page.getByText('1 completed')).toBeVisible()
    await checkScreen()
    await page.getByRole('button', { name: 'Progress', exact: true }).click()
    await expect(page.getByText('200 kg')).toBeVisible()
    await checkScreen()
    await page.getByRole('button', { name: 'Settings', exact: true }).click()
    await expect(page.getByRole('button', { name: 'Export' })).toBeVisible()
    await checkScreen()
  })
}
