import { chromium } from 'playwright-core'
import { strict as assert } from 'node:assert'
import { preview } from 'vite'
import { existsSync, mkdirSync } from 'node:fs'
mkdirSync('.artifacts', { recursive: true })
const server = await preview({ preview: { port: 4182, host: '127.0.0.1' } })
const browser = await chromium.launch({ channel: 'chrome' })
const cases = [
  [1440, 900, false],
  [390, 844, false],
  [319, 828, false],
  [375, 667, true],
  [1024, 768, true],
]
const base = server.resolvedUrls.local[0]
async function check([width, height, reduce]) {
  const mobile = width < 750
  const page = await browser.newPage({
    viewport: { width, height },
    reducedMotion: reduce ? 'reduce' : 'no-preference',
    isMobile: mobile,
    hasTouch: mobile,
  })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.setDefaultTimeout(5500)
  // Inspect the WhatsApp draft without contacting the clinic or any external service.
  await page.addInitScript(() => {
    window.open = (url) => {
      window.testDraft = url
    }
  })
  if (width === 1440) {
    const checkDirectLink = async () => {
      await page.waitForSelector('.treatment-heading a[href="#restorative"][aria-current="step"]')
      const { y } = await page.locator('#restorative').boundingBox()
      assert(Math.abs(y - 76) < 2, 'direct link placed at ' + y)
    }
    await page.goto(base + '#restorative')
    await checkDirectLink()
    await page.reload()
    await checkDirectLink()
    await page.goto('about:blank')
  }
  await page.goto(base)
  await page.evaluate(async () => await document.fonts.ready)
  const capture = async (name) =>
    page.screenshot({ path: '.artifacts/' + name + width + '.jpg', quality: 80 })
  await page.waitForTimeout(1650)
  await capture('first')
  const dialog = page.locator('[role=dialog]')
  async function close() {
    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'detached' })
  }
  const follow = async (id) => {
    if (mobile) {
      await page.locator('.menu-trigger').click()
      await page.locator('.mobile-menu a[href="#' + id + '"]').click()
      await dialog.waitFor({ state: 'detached' })
    } else await page.locator('.header a[href="#' + id + '"]').click()
    await page.waitForTimeout(reduce ? 200 : 1400)
    assert(page.url().endsWith('#' + id))
    const box = await page.locator('#' + id).boundingBox()
    assert(box.y >= -4 && box.y <= 180, 'incorrect anchor ' + id + ' ' + box.y)
  }
  const play = async (selector, name) => {
    await page.locator(selector).click()
    await dialog.waitFor()
    await page.waitForFunction(() => document.querySelector('.player video')?.currentTime > 0.1)
    await page.waitForTimeout(300)
    await capture(name)
    const v = await page.locator('.player video').evaluate((v) => ({
      duration: v.duration,
      width: v.videoWidth,
      height: v.videoHeight,
      paused: v.paused,
      position: v.currentTime,
    }))
    assert(!v.paused && v.position > 0.1)
    await close()
  }
  await page.locator('.header .compact').click()
  await page.locator('.booking input').fill('2099-05-01')
  await page.waitForTimeout(300)
  await capture('book')
  assert.equal(await page.locator('.call-list a').count(), 2)
  await page.locator('.booking button[type=submit]').click()
  const draft = new URL(await page.evaluate(() => window.testDraft))
  assert.equal(draft.hostname, 'wa.me')
  assert(draft.searchParams.get('text').includes('2099'))
  await close()
  assert.equal(await page.locator('.still-life button').count(), 0)
  await follow('studio')
  await capture('inside')
  await play('.full-play', 'fullscreen')
  await follow('treatments')
  await page.locator('.treatment-heading a[href="#restorative"]').click()
  await page.waitForTimeout(1400)
  const restoration = page.locator('[data-art="restorative"]')
  if (!reduce && width >= 310 && height >= 680) {
    await page.waitForSelector('.treatment-heading a[href="#restorative"][aria-current="step"]')
    assert.equal(await page.locator('.chapter[inert]').count(), 3)
  }
  const position = await restoration.boundingBox()
  assert(position.y >= 80 && position.y <= 180, 'restorative chapter at ' + position.y)
  await capture('restoration')
  await restoration.locator('button').click()
  await dialog.waitFor()
  await page.locator('.booking .button').click()
  assert(
    new URL(await page.evaluate(() => window.testDraft)).searchParams
      .get('text')
      .includes('restorative dentistry'),
  )
  await close()
  await follow('doctor')
  await page.evaluate(() => document.getElementById('journal').scrollIntoView({ behavior: 'instant' }))
  await page.waitForTimeout(950)
  await play('.reel:nth-child(1) button', 'opening')
  if (mobile) {
    await page.getByRole('button', { name: 'Next film' }).click()
    await page.waitForFunction(() => document.querySelector('.reels').scrollLeft > 100)
  }
  await play('.reel:nth-child(2) button', 'renovation')
  if (existsSync('dist/films/unboxing.mp4')) {
    await play('.reel:nth-child(3) button', 'unboxing')
  } else {
    assert.equal(await page.locator('.reel .coming').count(), 1)
  }
  await follow('contact')
  await page.locator('.credits a').click()
  await page.waitForFunction(() => window.scrollY === 0)
  assert.equal(await page.evaluate(() => scrollY), 0)
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
  await page.close()
  return { width, errors }
}
try {
  const results = await Promise.allSettled(cases.map(check))
  for (const r of results) console.log(r.status, r.reason || r.value)
  if (results.some((r) => r.reason || r.value?.errors.length)) process.exitCode = 1
} finally {
  await browser.close()
  await server.close()
}
