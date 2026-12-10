import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createServer } from 'vite'
import { proposedHeading } from '../src/pages/presentation/slides/shared/content/proposalSlide.ts'

const server = await createServer({
  mode: 'test',
  server: { host: '127.0.0.1', port: 0 },
})
let browser
try {
  await server.listen()
  browser = await chromium.launch({
    channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
  })
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } })
  page.setDefaultTimeout(10000)
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  const base = server.resolvedUrls.local[0].replace(/\/$/, '')

  const at = () => {
    const search = new URL(page.url()).searchParams
    return `${search.get('slide')}.${search.get('point') ?? '1'}`
  }
  const waitMove = async (from) => {
    await page.waitForFunction((was) => {
      const search = new URLSearchParams(location.search)
      return `${search.get('slide')}.${search.get('point') ?? '1'}` !== was
    }, from)
    return at()
  }
  const open = async (slide) => {
    await page.goto(`${base}/approach?slide=${slide}&point=1&play=false&voice=false`)
    await page.locator('.slide-stage').waitFor()
    await page.waitForTimeout(300)
  }
  // Find a slide by its heading, so adding a slide does not move this test's target.
  const slideHeaded = async (heading) => {
    for (let slide = 1; ; slide++) {
      await page.goto(`${base}/approach?slide=${slide}&point=1&play=false&voice=false`)
      const label = await page.locator('.slide-stage').getAttribute('aria-label')
      if (label.endsWith(`: ${heading}`)) return slide
      const [, total] = label.match(/ of (\d+):/)
      assert.ok(slide < Number(total), `no slide is headed "${heading}"`)
    }
  }
  const focused = () => page.evaluate(() => document.activeElement?.getAttribute('aria-label') ?? document.activeElement?.tagName)

  await open(1)
  assert.equal(await page.evaluate(() => document.activeElement === document.body), true)
  await page.keyboard.press('ArrowRight')
  assert.notEqual(await waitMove('1.1'), '1.1', 'ArrowRight on load moves the deck')

  await open(2)
  const stage = await page.locator('.slide-stage').boundingBox()
  await page.mouse.click(stage.x + 8, stage.y + 8)
  const before = at()
  await page.keyboard.press('ArrowRight')
  assert.notEqual(await waitMove(before), before, 'ArrowRight after clicking the slide moves the deck')

  await open(2)
  await page.keyboard.press('Shift+N')
  assert.equal(await waitMove('2.1'), '3.1', 'Shift+N jumps to the next slide')

  const portal = await slideHeaded(proposedHeading('D'))
  await open(portal)
  const search = page.locator('input[type="search"]')
  if (await search.count()) {
    await search.click()
    await page.keyboard.type('np')
    await page.keyboard.press('ArrowLeft')
    await page.keyboard.press('Home')
    await page.keyboard.press('End')
    await page.waitForTimeout(200)
    assert.equal(await search.inputValue(), 'np', 'typed letters reach the field')
    assert.equal(at(), `${portal}.1`, 'typing in the field does not move the deck')
  } else {
    console.log(`skip: slide ${portal} shows no search at its first point`)
  }

  await open(1)
  const next = page.getByRole('button', { name: 'Next point' })
  await next.focus()
  for (let press = 0; press < 400 && (await next.getAttribute('aria-disabled')) !== 'true'; press++) {
    const from = at()
    await page.keyboard.press('Enter')
    await waitMove(from)
    assert.equal(await focused(), 'Next point', `focus stays on Next after reaching ${at()}`)
  }
  assert.equal(await next.getAttribute('aria-disabled'), 'true', 'Next is unavailable at the end')
  assert.equal(await focused(), 'Next point', 'focus stays on Next at the end')

  await open(3)
  const captions = page.getByRole('button', { name: 'Captions', exact: true })
  if ((await captions.getAttribute('aria-pressed')) === 'true') await captions.click()
  const chip = page.locator('.slide-index-strip [aria-current="true"]')
  if (await chip.count()) {
    await chip.focus()
    await page.keyboard.press('Alt+ArrowLeft')
    await page.waitForTimeout(300)
    assert.equal(new URL(page.url()).pathname, '/approach')
    assert.equal(at(), '3.1', 'Alt+ArrowLeft in the strip does not move the deck')
    await page.keyboard.press('End')
    await waitMove('3.1')
    assert.match((await focused()) ?? '', /^Slide \d+/, 'focus follows End to the new page in the strip')
    assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-current')), 'true')
  } else {
    console.log('skip: the strip is hidden while captions are on')
  }

  assert.deepEqual(errors, [])
  console.log('deck keyboard: ok')
} finally {
  await browser?.close()
  await server.close()
}
