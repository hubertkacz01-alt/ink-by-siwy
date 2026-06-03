// Screenshot utility for Ink by Siwy
// Usage: node screenshot.mjs http://localhost:3000 [label]
// Screenshots saved to: temporary screenshots/screenshot-N[-label].png
//
// Uses Playwright (installed at C:\Users\Hubert\AppData\Local\Temp\pw-screenshot\)
// Playwright's Chrome is found via its internal mechanism

import { createRequire } from 'module'
import { existsSync, mkdirSync, readdirSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const require = createRequire(import.meta.url)

const PLAYWRIGHT_PATH = 'C:/Users/Hubert/AppData/Local/Temp/pw-screenshot/node_modules/playwright'
const { chromium } = require(PLAYWRIGHT_PATH)

const url = process.argv[2] ?? 'http://localhost:3000'
const label = process.argv[3] ? `-${process.argv[3]}` : ''

const screenshotDir = join(__dirname, 'temporary screenshots')
if (!existsSync(screenshotDir)) mkdirSync(screenshotDir, { recursive: true })

// Auto-increment screenshot number
const existing = existsSync(screenshotDir) ? readdirSync(screenshotDir) : []
let n = 1
while (existing.some((f) => f.startsWith(`screenshot-${n}`))) n++
const filename = `screenshot-${n}${label}.png`

const browser = await chromium.launch()

// Desktop
const desktop = await browser.newPage()
await desktop.setViewportSize({ width: 1280, height: 900 })
await desktop.goto(url, { waitUntil: 'networkidle', timeout: 20000 })
await desktop.screenshot({ path: join(screenshotDir, filename), fullPage: false })

// Mobile
const mobile = await browser.newPage()
await mobile.setViewportSize({ width: 390, height: 844 })
await mobile.goto(url, { waitUntil: 'networkidle', timeout: 20000 })
await mobile.screenshot({
  path: join(screenshotDir, `screenshot-${n}${label}-mobile.png`),
  fullPage: false,
})

await browser.close()
console.log(`Saved: ${filename} + mobile variant`)
