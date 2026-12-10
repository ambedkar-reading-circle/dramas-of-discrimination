import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createServer } from 'vite'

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
  await page.addInitScript(() => {
    const log = { requests: 0, releases: 0, spoken: [], cancels: 0, resumes: 0, held: null, sentinels: [], slow: false, grants: [] }
    window.__sleep = log
    let visibility = 'visible'
    Object.defineProperty(document, 'visibilityState', { get: () => visibility })
    Object.defineProperty(document, 'hidden', { get: () => visibility !== 'visible' })
    window.__setVisibility = (next) => {
      visibility = next
      if (next === 'hidden' && log.held && !log.slow) log.held.released = true
      document.dispatchEvent(new Event('visibilitychange'))
    }
    Object.defineProperty(navigator, 'wakeLock', {
      value: {
        request: async () => {
          log.requests++
          const sentinel = {
            released: false,
            release: async () => {
              sentinel.released = true
              log.releases++
            },
          }
          log.held = sentinel
          log.sentinels.push(sentinel)
          if (log.slow) await new Promise((grant) => log.grants.push(grant))
          return sentinel
        },
      },
    })
    const synth = window.speechSynthesis
    synth.speak = (utterance) => log.spoken.push(utterance.text)
    synth.cancel = () => log.cancels++
    synth.resume = () => log.resumes++
  })
  const base = server.resolvedUrls.local[0].replace(/\/$/, '')
  const log = () => page.evaluate(() => ({ ...window.__sleep, held: window.__sleep.held && !window.__sleep.held.released }))

  await page.goto(`${base}/approach?slide=1&point=1`)
  await page.locator('.slide-stage').waitFor()
  const start = page.getByRole('dialog', { name: 'This deck can autoplay and narrate aloud.' })
  await start.waitFor()
  await page.waitForTimeout(300)
  const early = await log()
  assert.equal(early.requests, 0, 'nothing plays while the start dialog asks')
  assert.equal(early.spoken.length, 0, 'nothing is read aloud while the start dialog asks')
  assert.match(new URL(page.url()).search, /play=true/, 'asking leaves the play switch in the link')
  // Space on the focused Start button would rightly start; press it on a toggle instead, twice to leave it as it was.
  await start.getByRole('button', { name: 'Captions', exact: true }).focus()
  await page.keyboard.press('Space')
  await page.keyboard.press('Space')
  await page.waitForTimeout(100)
  assert.equal((await log()).requests, 0, 'Space does not reach the deck behind the dialog')
  assert.equal(await start.isVisible(), true, 'Space on a toggle leaves the dialog open')
  await start.getByRole('button', { name: 'Start', exact: true }).click()
  assert.equal(await start.isVisible(), false, 'starting closes the dialog')
  await page.waitForFunction(() => window.__sleep.requests > 0 && window.__sleep.spoken.length > 0)
  let state = await log()
  assert.equal(state.requests, 1, 'autoplay asks to keep the screen awake')
  assert.equal(state.held, true, 'the screen stays awake while the deck plays')

  const spokenBefore = state.spoken.length
  const lastLine = state.spoken.at(-1)
  await page.evaluate(() => window.__setVisibility('hidden'))
  assert.equal((await log()).held, false, 'the browser drops the lock while the screen sleeps')
  await page.evaluate(() => window.__setVisibility('visible'))
  await page.waitForFunction((was) => window.__sleep.spoken.length > was, spokenBefore)
  state = await log()
  assert.equal(state.requests, 2, 'waking asks to keep the screen awake again')
  assert.equal(state.held, true, 'the screen stays awake after waking')
  assert.ok(state.resumes >= 1, 'waking un-sticks the speech engine')
  assert.equal(state.spoken[spokenBefore], lastLine, 'waking reads the current line again')

  await page.getByRole('button', { name: 'Pause' }).click()
  await page.waitForFunction(() => window.__sleep.releases > 0)
  state = await log()
  assert.equal(state.held, false, 'pausing lets the screen sleep again')
  const spokenPaused = state.spoken.length
  await page.evaluate(() => window.__setVisibility('hidden'))
  await page.evaluate(() => window.__setVisibility('visible'))
  await page.waitForTimeout(300)
  state = await log()
  assert.equal(state.spoken.length, spokenPaused, 'waking while paused stays quiet')
  assert.equal(state.requests, 2, 'waking while paused does not keep the screen awake')

  await page.evaluate(() => {
    window.__sleep.slow = true
  })
  await page.getByRole('button', { name: 'Play the deck with captions' }).click()
  await page.waitForFunction(() => window.__sleep.grants.length === 1)
  await page.evaluate(() => window.__setVisibility('hidden'))
  await page.evaluate(() => window.__setVisibility('visible'))
  await page.waitForFunction(() => window.__sleep.grants.length === 2)
  await page.evaluate(() => window.__sleep.grants.forEach((grant) => grant()))
  await page.getByRole('button', { name: 'Pause' }).click()
  await page.waitForTimeout(300)
  assert.equal(await page.evaluate(() => window.__sleep.sentinels.slice(2).filter((s) => !s.released).length), 0, 'overlapping grants leave no lock behind')

  assert.deepEqual(errors, [])
  console.log('deck sleep: ok')
} finally {
  await browser?.close()
  await server.close()
}
