// Testes das regras e das 12 configurações. Rode com: npm test
import test from 'node:test'
import assert from 'node:assert/strict'
import { challengeConfigs } from '../src/challenges/configs/index.js'
import { playableCharacters } from '../src/data/playableCharacters.js'
import { checkSlot } from '../src/challenges/archetypes/Workbench/checkSlot.js'
import { firstError, runRound } from '../src/challenges/archetypes/Simulation/simulationRules.js'
import { initialState, isAtExit, move } from '../src/challenges/archetypes/Grid/gridRules.js'
import { videoSource } from '../src/utils/video.js'

const entries = Object.entries(challengeConfigs)
const byEngine = (name) => entries.filter(([, c]) => c.archetype === name)

test('as 12 personagens jogáveis têm atividade', () => {
  assert.equal(entries.length, 12)
  assert.deepEqual(Object.keys(challengeConfigs).sort(), playableCharacters.map((c) => c.id).sort())
})

for (const [id, config] of entries) {
  test(`${id}: objetivo, conceito, guia completo e 2 dicas`, () => {
    const { summary, formulaOrRule, steps, example } = config.briefing
    for (const text of [config.objective, config.concept, summary, formulaOrRule, example]) assert.ok(text)
    assert.ok(steps.length >= 3)
    assert.equal(config.hints.length, 2)
    assert.ok(['workbench', 'simulation', 'grid', 'rotation'].includes(config.archetype))
  })
}

for (const [id, config] of byEngine('workbench')) {
  test(`${id}: toda resposta existe entre as opções e cabe na lacuna`, () => {
    for (const slot of config.slots) {
      const ids = slot.options.map((o) => o.id)
      assert.ok(slot.answer.every((a) => ids.includes(a)), slot.id)
      assert.ok(slot.answer.length <= (config.maxPerSlot ?? 1), slot.id)
      assert.equal(checkSlot(slot, slot.answer), null)
    }
  })
}

for (const [id, config] of byEngine('simulation')) {
  test(`${id}: o passo de cada controle alcança a faixa-alvo`, () => {
    for (const s of config.stages.flatMap((st) => st.sliders)) {
      const first = s.min + Math.ceil((s.target[0] - s.min) / s.step - 1e-9) * s.step
      assert.ok(first <= s.target[1] + 1e-9, s.id)
    }
  })
}

test('Marie Curie: rodadas, pausa de contenção e avisos', () => {
  const { rounds, stages } = challengeConfigs['marie-curie']
  const zero = { purity: 0, exposure: 0 }
  assert.deepEqual(runRound(rounds, zero, true).state, { purity: 25, exposure: 8 })
  assert.deepEqual(runRound(rounds, zero, false).state, { purity: 10, exposure: 18 })
  // 54 + 18 passaria de 65: a pureza não muda e 20 mSv se dissipam
  assert.deepEqual(runRound(rounds, { purity: 30, exposure: 54 }, false), {
    state: { purity: 30, exposure: 34 },
    contained: true,
  })
  let state = zero
  for (let i = 0; i < 4; i++) state = runRound(rounds, state, true).state
  assert.equal(state.purity, 100)
  assert.equal(firstError(stages[0], { temperatura: 560, blindagem: 10 }), 'Blindagem fina para o turno')
})

test('Katherine Johnson: avisos específicos', () => {
  const [stage] = challengeConfigs['katherine-johnson'].stages
  assert.equal(firstError(stage, { angulo: -10, impulso: 72 }), 'Ângulo íngreme demais')
  assert.equal(firstError(stage, { angulo: -2, impulso: 20 }), 'Impulso baixo demais')
})

test('Margaret Hamilton: encerrar só os dois processos secundários', () => {
  const [slot] = challengeConfigs['margaret-hamilton'].slots
  assert.equal(checkSlot(slot, ['impressora', 'diagnostico']), null)
  for (const critical of ['pouso', 'guias', 'telemetria'])
    assert.match(checkSlot(slot, ['diagnostico', 'impressora', critical]), /crítico/)
  assert.match(checkSlot(slot, ['diagnostico']), /falta/)
})

test('Hipátia: cada passarela começa errada e se resolve em quartos de volta', () => {
  const targets = challengeConfigs.hipatia.pieces.map((p) => p.target)
  assert.deepEqual(targets, [90, 180, 90])
})

// Busca em largura: tenta todas as jogadas possíveis até achar a saída.
function isSolvable(level) {
  const queue = [initialState(level)]
  const seen = new Set()
  for (const state of queue) {
    if (isAtExit(level, state)) return true
    for (const [dr, dc] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
      const next = move(level, state, [state.pos[0] + dr, state.pos[1] + dc])
      const key = JSON.stringify([next.pos, next.trail])
      if (!seen.has(key)) queue.push(next)
      seen.add(key)
    }
  }
  return false
}

test('Agnodice: a fase tem solução; com o guarda em [0, 2], como na ficha, não teria', () => {
  const { level } = challengeConfigs.agnodice
  assert.equal(isSolvable(level), true)
  assert.equal(isSolvable({ ...level, guards: [[0, 2], [3, 1]] }), false)
})

test('Agnodice: rastro fecha a casa por 2 turnos e guarda devolve à entrada', () => {
  const { level } = challengeConfigs.agnodice
  let state = move(level, initialState(level), [0, 1])
  for (let turn = 0; turn < 2; turn++) {
    state = move(level, state, [0, 0])
    assert.deepEqual(state.pos, [0, 1])
  }
  assert.deepEqual(move(level, state, [0, 0]).pos, [0, 0])
  const nextToGuard = { pos: [0, 2], trail: [], message: '' }
  assert.deepEqual(move(level, nextToGuard, [0, 3]).pos, level.start)
})

test('Bettisia: só as 2 objeções de critério jurídico e mérito são aceitas', () => {
  const [slot] = challengeConfigs['bettisia-gozzadini'].slots
  assert.equal(slot.options.length, 4)
  assert.equal(checkSlot(slot, ['norma', 'precedente']), null)
  for (const invalid of ['costume', 'reputacao']) assert.ok(checkSlot(slot, ['norma', invalid]))
})

test('Pitch: reconhece links do YouTube, arquivo local e slot vazio', () => {
  const embed = { type: 'youtube', src: 'https://www.youtube-nocookie.com/embed/abc_DEF-123' }
  for (const url of [
    'https://www.youtube.com/watch?v=abc_DEF-123&t=5s',
    'https://youtu.be/abc_DEF-123?si=xyz',
    'https://www.youtube.com/embed/abc_DEF-123',
    'https://www.youtube.com/shorts/abc_DEF-123',
  ]) assert.deepEqual(videoSource(url), embed)
  assert.deepEqual(videoSource('/pitch.mp4'), { type: 'file', src: '/pitch.mp4' })
  assert.equal(videoSource(''), null)
})
