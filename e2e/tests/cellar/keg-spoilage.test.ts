import { test, expect } from '@playwright/test'

import { loadFixture } from '../../test-utils/load-fixture.js'

// Tall enough to show every keg at once, so that each spoilage label can be
// compared in a single Playwright UI snapshot.
test.use({ viewport: { width: 1280, height: 1600 } })

// The colors are MUI's default palette values.
const spoilingKegs = [
  { name: 'Fermented Carrot', label: 'very low', color: 'rgb(46, 125, 50)' },
  { name: 'Fermented Spinach', label: 'low', color: 'rgb(2, 136, 209)' },
  { name: 'Fermented Pumpkin', label: 'medium', color: 'rgb(237, 108, 2)' },
  { name: 'Fermented Onion', label: 'high', color: 'rgb(211, 47, 47)' },
  { name: 'Fermented Corn', label: 'very high', color: 'rgb(211, 47, 47)' },
]

test('should show a color-coded spoilage risk for each keg that can spoil', async ({
  page,
}) => {
  await loadFixture(page, 'keg-spoilage')

  await page.getByText(': Home').click()
  await page.getByRole('option', { name: ': Cellar' }).click()

  for (const { name, label, color } of spoilingKegs) {
    await test.step(`${name}: ${label}`, async () => {
      const keg = page.locator('.Keg').filter({ hasText: name })

      await expect(keg.getByText(`Spoilage risk: ${label}`)).toBeVisible()
      await expect(keg.getByText(label, { exact: true })).toHaveCSS(
        'color',
        color
      )
    })
  }

  await test.step('Chardonnay Wine: never spoils', async () => {
    const wineKeg = page.locator('.Keg').filter({ hasText: 'Chardonnay Wine' })

    await expect(wineKeg).toBeVisible()
    await expect(wineKeg.getByText('Spoilage risk')).toHaveCount(0)
  })
})
