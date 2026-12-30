const isInRange = (slider, value) => value >= slider.target[0] && value <= slider.target[1]

// Medidor derivado (0–100%): distância média dos controles até o centro da faixa-alvo,
// relativa a meia escala de cada controle. 0% = tudo no centro.
export function deviation(sliders, values) {
  const parts = sliders.map((s) => {
    const center = (s.target[0] + s.target[1]) / 2
    return Math.abs(values[s.id] - center) / ((s.max - s.min) / 2)
  })
  return Math.round((100 * parts.reduce((a, b) => a + b, 0)) / parts.length)
}

// Primeiro controle fora da faixa → mensagem de diagnóstico; null se todos estão certos.
export function firstError(stage, values) {
  for (const s of stage.sliders) {
    const value = values[s.id]
    if (isInRange(s, value)) continue
    const specific = value > s.target[1] ? s.errorHigh : s.errorLow
    return specific ?? stage.error ?? `${s.label} fora da faixa esperada`
  }
  return null
}

// Uma rodada do modo "rounds" (Marie Curie). Devolve o novo estado e a mensagem.
// state: { purity, exposure } | ok: controles na faixa nesta rodada
export function runRound(rules, state, ok) {
  const exposure = state.exposure + (ok ? rules.exposureOk : rules.exposureBad)
  if (exposure > rules.exposureLimit) {
    // Pausa de contenção: a rodada não avança e parte da exposição se dissipa.
    return {
      state: { ...state, exposure: Math.max(0, state.exposure - rules.containmentRecovery) },
      contained: true,
    }
  }
  const purity = Math.min(rules.purityGoal, state.purity + (ok ? rules.purityOk : rules.purityBad))
  return { state: { purity, exposure }, contained: false }
}
