import { expect, test } from '@playwright/test'

/**
 * Gratis-Modelle page (`#67`).
 *
 * The page body is generated weekly by `scripts/gratis-modelle/render.mjs` from
 * `docs/Recherche/gratis-modelle/*`, so this suite asserts only the parts that
 * are stable by construction — title, H1, the layout's back link, link hygiene
 * and the internal-links-answer-200 invariant shared with the other markdown
 * pages. The section list may grow with the renderer; assertions on it live in
 * the render test, not here.
 */

const PATH = '/gratis-modelle'
const TITLE = 'Gratis-Modelle — KI-Kustodiat'
const H1 = 'Gratis-Modelle'

test.describe('gratis-modelle page structure', () => {
  test('renders the generated document at its real path', async ({ page }) => {
    await page.goto(PATH)

    await expect(page).toHaveTitle(TITLE)
    // 200 + prerendered text, not a "Lade …" placeholder shell.
    await expect(page.locator('main')).not.toContainText('Lade …')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(H1)

    // The one link the layout adds outside the Markdown.
    const first = page.locator('main a').first()
    await expect(first).toHaveAttribute('href', '/')
    await expect(first).toHaveText('← Zur Startseite')
  })

  test('keeps link hygiene (no .md targets, no legacy hash routes)', async ({ page }) => {
    await page.goto(PATH)

    await expect(page.locator('main a[href$=".md"]:not([href^="http"])')).toHaveCount(0)
    const hrefs = await page
      .locator('main a')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''))
    expect(hrefs.filter((href) => href.startsWith('#/'))).toEqual([])
  })

  test('only links to internal pages that answer 200', async ({ page, request }) => {
    await page.goto(PATH)

    const internal = await page
      .locator('main a')
      .evaluateAll((links) =>
        links
          .map((link) => link.getAttribute('href') ?? '')
          .filter((href) => href.startsWith('/')),
      )

    expect(internal.length).toBeGreaterThan(0)
    for (const href of [...new Set(internal)]) {
      const response = await request.get(href)
      expect(response.status(), href).toBe(200)
    }
  })

  test('rendered sections appear in the fixed order (ABSCHNITTE aus render.mjs)', async ({
    page,
  }) => {
    await page.goto(PATH)

    const h2 = await page
      .locator('main h2')
      .evaluateAll((elements) => elements.map((element) => (element.textContent ?? '').trim()))

    expect(h2).toEqual([
      'Womit anfangen',
      'Anbieter',
      'Modelle nach Anbieter',
      'Modelle nach Fähigkeit',
      'Steckbriefe',
      'Was Nutzer berichten',
      'Was Gratis wirklich kostet',
    ])
  })

  test('keeps every table non-empty and well-formed', async ({ page }) => {
    await page.goto(PATH)

    const tables = await page.locator('main table').evaluateAll((elements) =>
      elements.map((table) => ({
        zeilen: table.querySelectorAll('tr').length,
        spalten: table.querySelector('tr')?.querySelectorAll('th,td').length ?? 0,
      })),
    )

    expect(tables.length).toBeGreaterThan(0)
    for (const tabelle of tables) {
      expect(tabelle.zeilen).toBeGreaterThanOrEqual(2)
      expect(tabelle.spalten).toBeGreaterThanOrEqual(2)
    }
  })
})
