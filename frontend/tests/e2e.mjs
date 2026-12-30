// Teste no navegador: joga as 12 atividades de verdade. Rode com: npm run test:e2e
// Controla um Edge sem janela pelo protocolo de depuração (CDP), sem dependências extras.
// Outro navegador Chromium: defina BROWSER_PATH. Capturas de tela: defina SHOTS=pasta.
import { spawn } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { preview } from 'vite'
import { challengeConfigs } from '../src/challenges/configs/index.js'

const BROWSER = process.env.BROWSER_PATH ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const SHOTS = process.env.SHOTS
const PORT = 9333
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// ---------- navegador ----------
const server = await preview({ preview: { port: 4180 }, logLevel: 'error' })
const BASE = server.resolvedUrls.local[0].replace(/\/$/, '')
const profile = mkdtempSync(join(tmpdir(), 'shebuild-e2e-'))
const browser = spawn(BROWSER, ['--headless=new', '--disable-gpu', '--no-first-run',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, 'about:blank'])
const exited = new Promise((r) => browser.once('exit', r))

let page
for (let i = 0; i < 60 && !page; i++) {
  await sleep(250)
  try {
    page = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((t) => t.type === 'page')
  } catch { /* o navegador ainda está abrindo */ }
}
if (!page) throw new Error('O navegador não abriu')
const ws = new WebSocket(page.webSocketDebuggerUrl)
await new Promise((r) => ws.addEventListener('open', r))

let seq = 0
const pending = new Map()
const pageErrors = []
ws.addEventListener('message', ({ data }) => {
  const msg = JSON.parse(data)
  if (msg.method === 'Runtime.exceptionThrown') pageErrors.push(msg.params.exceptionDetails.exception?.description)
  pending.get(msg.id)?.(msg)
  pending.delete(msg.id)
})
const send = (method, params = {}) => new Promise((r) => {
  pending.set(++seq, r)
  ws.send(JSON.stringify({ id: seq, method, params }))
})

// ---------- ajudantes ----------
const q = JSON.stringify
async function js(expression) {
  const { result } = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description)
  return result.result.value
}
// Repete até a condição valer: mais rápido e confiável que uma pausa fixa.
async function until(expression, label = expression) {
  for (let i = 0; i < 200; i++) {
    if (await js(expression).catch(() => false)) return
    await sleep(25)
  }
  throw new Error(`Não aconteceu: ${label}`)
}
const text = (sel) => js(`document.querySelector(${q(sel)})?.textContent ?? ''`)
const seeText = (sel, part) =>
  until(`[...document.querySelectorAll(${q(sel)})].some((e) => e.textContent.includes(${q(part)}))`, `"${part}" em ${sel}`)
const count = (sel) => js(`document.querySelectorAll(${q(sel)}).length`)
const frame = () => js('new Promise((r) => requestAnimationFrame(() => setTimeout(r)))')
async function click(sel, start = '') {
  await js(`(() => {
    const el = [...document.querySelectorAll(${q(sel)})].find((e) => e.textContent.trim().startsWith(${q(start)}))
    if (!el) throw new Error('não achei: ' + ${q(`${sel} ${start}`)})
    el.click()
  })()`)
  await frame()
}
async function press(key, keyCode, char) {
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key, code: key, windowsVirtualKeyCode: keyCode, text: char })
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key, code: key, windowsVirtualKeyCode: keyCode })
  await frame()
}
async function go(path, ready) {
  await js(`window.__old = true`)
  await send('Page.navigate', { url: BASE + path })
  await until(`!window.__old && document.readyState === 'complete' && !!document.querySelector(${q(ready)})`, path)
}
async function setRange(i, value) {
  await js(`(() => {
    const el = document.querySelectorAll('.sim-slider input')[${i}]
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, '${value}')
    el.dispatchEvent(new Event('input', { bubbles: true }))
  })()`)
  await frame()
}
async function shot(name) {
  if (!SHOTS) return
  mkdirSync(SHOTS, { recursive: true })
  const { result } = await send('Page.captureScreenshot', { format: 'png' })
  writeFileSync(join(SHOTS, `${name}.png`), Buffer.from(result.data, 'base64'))
}
const screen = (width, height) =>
  send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false })
const noOverflow = async (label) =>
  assert.ok(await js('document.documentElement.scrollWidth <= innerWidth'), `rolagem lateral: ${label}`)

// Abre e fecha o guia no meio do desafio. "snapshot" diz o que não pode mudar.
async function checkGuide(id, snapshot) {
  const before = await js(snapshot)
  await click('.shell-actions button', 'Como resolver / Guia')
  assert.equal(await js(`document.querySelector('.guide-dialog').open`), true, `${id}: guia abre`)
  assert.ok((await text('.guide-dialog')).includes(challengeConfigs[id].briefing.steps[0]), `${id}: passo a passo`)
  if (id === 'merit-ptah') {
    const time = await text('.wb-timer')
    await sleep(2100)
    assert.equal(await text('.wb-timer'), time, 'relógio pausa com o guia aberto')
  }
  if (id === 'ada-lovelace') await shot('guia-aberto')
  await click('.guide-dialog button', 'Voltar ao desafio')
  assert.equal(await js(`document.querySelector('.guide-dialog').open`), false, `${id}: guia fecha`)
  assert.equal(await js(snapshot), before, `${id}: progresso mantido`)
}

// ---------- como jogar cada motor ----------
const play = {
  async workbench(id, config) {
    for (const [i, slot] of config.slots.entries()) {
      await js(`document.querySelectorAll('.wb-slot-title')[${i}].click()`)
      await frame()
      for (const a of slot.answer) await click('.wb-option', slot.options.find((o) => o.id === a).label)
      if (i === 0) {
        assert.equal(await count('.wb-chip'), slot.answer.length)
        await checkGuide(id, `document.querySelector('.wb-slots').textContent`)
      }
    }
    await shot(id)
    await click('.wb-footer button')
  },
  async simulation(id, config) {
    for (const [i, stage] of config.stages.entries()) {
      for (const [j, s] of stage.sliders.entries()) {
        const center = (s.target[0] + s.target[1]) / 2
        await setRange(j, s.min + Math.round((center - s.min) / s.step) * s.step)
      }
      if (i === 0) await checkGuide(id, `[...document.querySelectorAll('.sim-slider input')].map((e) => e.value).join()`)
      await shot(`${id}-${i + 1}`)
      const rounds = config.rounds ? 4 : 1
      for (let r = 0; r < rounds; r++) await click('.sim-footer button')
    }
  },
  async grid(id) {
    // Teclado de verdade, sem clicar no tabuleiro.
    await press('ArrowRight', 39)
    await seeText('.grid-message', 'coluna 2')
    await press('ArrowLeft', 37)
    await seeText('.grid-message', 'Seu rastro')
    await shot(id)
    await checkGuide(id, `document.querySelector('.grid-board').innerHTML`)
    await click('[aria-label^="Linha 1, coluna 3"]')
    await click('[aria-label^="Linha 1, coluna 4"]')
    await seeText('.grid-message', 'Um guarda viu você')
    for (const cell of ['1, coluna 2', '1, coluna 3', '2, coluna 3', '2, coluna 4', '3, coluna 4', '4, coluna 4'])
      await click(`[aria-label^="Linha ${cell}"]`)
  },
  async rotation(id, config) {
    await click('.rotation .btn-primary')
    await seeText('.rot-message', 'S1, S2, S3')
    await click('.rot-controls button', 'Girar S1')
    await checkGuide(id, `document.querySelector('.rotation').innerHTML`)
    await shot(id)
    for (const p of config.pieces.slice(1))
      for (let a = 0; a < p.target; a += 90) await click('.rot-controls button', `Girar ${p.label}`)
    await click('.rotation .btn-primary')
  },
}

// ---------- roteiro ----------
try {
  await send('Page.enable')
  await send('Runtime.enable')
  await screen(1400, 1000)
  await go('/mapa', 'a.totem')

  // 1. As 12 atividades, da tela de entrada à conclusão
  let done = 0
  for (const [id, config] of Object.entries(challengeConfigs)) {
    await go(`/desafio/${id}`, '.guide-card')
    assert.ok((await text('.guide-card')).includes(config.briefing.example), `${id}: exemplo na entrada`)
    assert.equal(await count('.workbench, .simulation, .grid-game, .rotation'), 0, `${id}: desafio só depois de começar`)
    if (done === 0) await shot('entrada')
    // Enter no botão, para provar que dá para começar só com o teclado
    await js(`document.querySelector('.guide-card .btn-primary').focus()`)
    await press('Enter', 13, '\r')
    await until(`!document.querySelector('.guide-card')`, `${id}: começar`)
    if (config.archetype === 'grid') assert.ok(await js(`document.activeElement.matches('.grid-cell')`), 'foco no pátio')
    await click('[aria-label="Dica"]')
    await click('.shell-hint button', 'Ver passo prático')
    assert.ok((await text('#shell-hint')).includes(config.hints[1]), `${id}: dica 2`)
    await click('[aria-label="Dica"]')
    if (config.archetype === 'grid') await js(`document.querySelector('.grid-cell').focus()`)
    await play[config.archetype](id, config)
    await seeText('.challenge-complete', 'Desafio concluído')
    assert.equal(await count('.complete-card'), 1, `${id}: cartão novo`)
    done++
    console.log(`ok ${done}/12 ${id}`)
  }

  // 2. Mensagens de erro e casos especiais
  const start = async (id) => { await go(`/desafio/${id}`, '.guide-card'); await click('.guide-card button') }
  await start('lise-meitner')
  await click('.wb-option', 'Hélio residual')
  await click('.wb-footer button')
  await seeText('.wb-error', 'A medição não explica a massa ausente')
  await start('merit-ptah')
  await click('.shell-button', 'Modo sem timer')
  assert.equal(await count('.wb-timer'), 0, 'modo sem timer')
  await click('.wb-option', 'Resina')
  await click('.wb-footer button')
  await seeText('.wb-error', 'Falta componente')
  await start('marie-curie')
  await setRange(0, 560)
  await click('.sim-footer button')
  await seeText('.sim-message', 'Blindagem fina para o turno')
  await start('sonia-sylvia')
  await seeText('.sim-slider-info', 'alvo 430 a 490')
  await click('.shell-button', 'Reiniciar')
  assert.equal(await count('.simulation'), 1, 'Reiniciar volta ao desafio, sem repetir a entrada')

  // 3. Mapa e Acervo
  await go('/mapa', 'a.totem')
  assert.equal(await count('a.totem.is-done'), 12)
  await seeText('.hud-vault', '12 / 12')
  await click('.hud-vault')
  assert.equal(await count('.char-card.is-locked'), 0, 'Acervo completo')
  await js(`document.querySelector('dialog.vault').close()`)
  await click('.hud-filter button', 'T')
  await go('/mapa/hipatia', '#bio-title')
  assert.equal(await js('document.activeElement.id'), 'bio-title', 'foco no título da biografia')
  await press('Escape', 27)
  await until(`location.pathname === '/mapa'`, 'Esc fecha a biografia')
  await go('/mapa/xyz', 'a.totem')
  assert.equal(await js('location.pathname'), '/mapa', 'endereço inválido')

  // 4. Pitch: chega pelo mapa e pela landing; mostra o vídeo ou o aviso de que falta inserir
  for (const [path, link] of [['/mapa', '.map-hud a'], ['/', '.landing-nav a']]) {
    await go(path, link)
    await click(link, 'Pitch')
    await until(`location.pathname === '/pitch'`, `link do Pitch em ${path}`)
    assert.equal(await count('.pitch-video, .pitch-empty'), 1, 'vídeo ou aviso')
  }
  await shot('pitch')

  // 5. Celular (390 px): nada pode criar rolagem lateral
  await screen(390, 844)
  await go('/', 'h1')
  await noOverflow('landing')
  await shot('celular-landing')
  await go('/pitch', 'h1')
  await noOverflow('pitch')
  for (const id of Object.keys(challengeConfigs)) {
    await go(`/desafio/${id}`, '.guide-card')
    await noOverflow(`${id} (entrada)`)
    if (id === 'hipatia') await shot('celular-entrada')
    await click('.guide-card button')
    await noOverflow(id)
    if (['hipatia', 'agnodice', 'sonia-sylvia', 'ada-lovelace'].includes(id)) await shot(`celular-${id}`)
  }

  assert.deepEqual(pageErrors, [], 'erros de JavaScript na página')
  console.log('TODOS OS TESTES PASSARAM')
} catch (e) {
  await shot('falha')
  console.error('FALHOU:', e.message)
  process.exitCode = 1
} finally {
  await send('Browser.close')
  await Promise.race([exited, sleep(5000)])
  await server.close()
  // O Windows pode demorar a soltar os arquivos do perfil temporário.
  try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }) } catch { /* fica no temp */ }
}
process.exit()
