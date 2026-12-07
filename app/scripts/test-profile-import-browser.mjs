import assert from 'node:assert/strict'
import { existsSync, mkdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { chromium } from 'playwright'

const executablePath = process.env.BROWSER_EXECUTABLE || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
assert(existsSync(executablePath), 'Defina BROWSER_EXECUTABLE com o caminho do navegador.')
const browser = await chromium.launch({ headless: true, executablePath })
const page = await browser.newPage({ viewport: { width: 1000, height: 1000 } })
const errors = []
page.on('pageerror', error => errors.push(error.message))
const hash = readFileSync(resolve('shared/src/domain/quizScoring.ts'), 'utf8').match(/QUESTION_HASH = '([^']+)'/)[1]
const profile = { schema_version: 1, question_hash: hash, completed_at: '2026-12-06T12:00:00Z', scores: { economic: 25, diplomatic: 50, state: 75, society: 100 } }
const upload = value => page.getByLabel('Arquivo JSON do teste').setInputFiles({ name: '8values-perfil.json', mimeType: 'application/json', buffer: Buffer.from(typeof value === 'string' ? value : JSON.stringify(value)) })
const read = () => page.evaluate(() => JSON.parse(localStorage.getItem('values-profile-v1')))

try {
  await page.route('http://127.0.0.1:5173/**', route => {
    const pathname = new URL(route.request().url()).pathname
    const asset = pathname.startsWith('/assets/')
    return route.fulfill({ path: resolve('web/dist', asset ? pathname.slice(1) : 'index.html'), contentType: asset ? (pathname.endsWith('.css') ? 'text/css' : 'application/javascript') : 'text/html' })
  })
  await page.goto('http://127.0.0.1:5173/')
  assert.equal(await page.getByRole('link', { name: /Importar resultado/ }).count(), 0)
  assert.equal(await page.locator('input[type="file"]').count(), 0)
  await page.getByRole('link', { name: 'Meu resultado', exact: true }).click()
  await page.getByRole('heading', { name: 'Importar resultado do teste', exact: true }).waitFor()
  await upload('{')
  await page.getByRole('alert').filter({ hasText: 'Não foi possível ler este JSON' }).waitFor()
  assert.equal(await read(), null)
  await upload({ ...profile, question_hash: 'antigo' })
  await page.getByRole('alert').filter({ hasText: 'Resultado inválido' }).waitFor()
  await upload(' '.repeat(10001))
  await page.getByRole('alert').filter({ hasText: 'limite de 10 KB' }).waitFor()
  await upload({ ...profile, scores: { ...profile.scores, economic: 101 } })
  await page.getByRole('alert').filter({ hasText: 'Resultado inválido' }).waitFor()
  assert.equal(await read(), null)
  // O mesmo arquivo pode ser escolhido novamente após uma falha de gravação.
  await page.evaluate(() => { window.originalSetItem = Storage.prototype.setItem; Storage.prototype.setItem = () => { throw new Error('blocked') } })
  await upload(profile)
  await page.getByRole('alert').filter({ hasText: 'Não foi possível salvar o resultado' }).waitFor()
  assert.equal(await read(), null)
  await page.evaluate(() => { Storage.prototype.setItem = window.originalSetItem })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.locator('#importar-resultado').scrollIntoViewIfNeeded()
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Layout deve caber em celular.')
  mkdirSync(resolve('test-results'), { recursive: true })
  await page.screenshot({ path: resolve('test-results/profile-import-mobile.png'), fullPage: true })
  await upload({ ...profile, answers: ['campo descartado'] })
  await page.getByRole('heading', { name: 'Seus quatro eixos', exact: true }).waitFor()
  assert.deepEqual(await read(), profile)
  assert.equal(await page.locator('#importar-resultado').count(), 0, 'Importação deve desaparecer após carregar o resultado.')
  await page.reload()
  await page.getByRole('heading', { name: 'Seus quatro eixos', exact: true }).waitFor()
  assert.deepEqual(await read(), profile)
  assert.equal(await page.locator('#importar-resultado').count(), 0, 'Resultado salvo deve manter a importação oculta.')
  await page.getByRole('link', { name: 'Teste', exact: true }).click()
  assert.equal(await page.getByRole('link', { name: /Importar resultado/ }).count(), 0)
  assert.equal(await page.locator('input[type="file"]').count(), 0)
  await page.getByRole('link', { name: 'Meu resultado', exact: true }).click()
  await page.getByRole('heading', { name: 'Seus quatro eixos', exact: true }).waitFor()
  assert.equal(await page.locator('#importar-resultado').count(), 0)
  await page.getByRole('button', { name: 'Apagar meus dados locais', exact: true }).click()
  await page.getByRole('dialog').getByRole('button', { name: 'Sim, apagar dados do site', exact: true }).click()
  await page.getByRole('heading', { level: 1 }).filter({ hasText: 'Conheça seus valores e compare' }).waitFor()
  await page.getByRole('link', { name: 'Meu resultado', exact: true }).click()
  await page.getByRole('heading', { name: 'Importar resultado do teste', exact: true }).waitFor()
  assert.equal(await read(), null)
  assert.deepEqual(errors, [])
  console.log('Importação verificada: somente em Meu resultado sem perfil, oculta após importar e recarregar, reaparece após apagar o resultado, validação de JSON, falha de armazenamento e celular.')
} finally { await browser.close() }
