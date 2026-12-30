import { useState } from 'react'
import { deviation, firstError, runRound } from './simulationRules.js'
import './Simulation.css'

// Mostra o valor com as casas decimais do passo (passo 0.2 → "5.6", passo 5 → "430").
function format(value, step) {
  const decimals = String(step).split('.')[1]?.length ?? 0
  return value.toFixed(decimals)
}

// Barra de 0 a 100 (as escalas das fichas usam 0–100), com marca opcional de limite.
function Meter({ label, value, limit, unit = '%' }) {
  return (
    <div className="sim-meter">
      <span>{label}</span>
      <div className="sim-meter-track" aria-hidden="true">
        <div className="sim-meter-fill" style={{ width: `${Math.min(value, 100)}%` }} />
        {limit !== undefined && <div className="sim-meter-limit" style={{ left: `${limit}%` }} />}
      </div>
      <span className="mono">
        {Math.round(value)} {unit}
        {limit !== undefined && ` (limite ${limit} ${unit})`}
      </span>
    </div>
  )
}

// Motor do arquétipo Simulação / Calibração: controles deslizantes com faixa de acerto,
// medidor derivado, etapas em sequência e (opcional) rodadas com exposição acumulada.
function Simulation({ config, onComplete }) {
  const { stages, rounds } = config
  const [stageIndex, setStageIndex] = useState(0)
  const [values, setValues] = useState(() =>
    Object.fromEntries(stages.flatMap((st) => st.sliders.map((s) => [s.id, s.start ?? s.min]))),
  )
  const [message, setMessage] = useState('')
  const [roundState, setRoundState] = useState({ purity: 0, exposure: 0 })

  const stage = stages[stageIndex]
  const dev = deviation(stage.sliders, values)

  function setValue(id, value) {
    setValues((v) => ({ ...v, [id]: value }))
    setMessage('')
  }

  function validate() {
    const error = firstError(stage, values)

    if (rounds) {
      const result = runRound(rounds, roundState, !error)
      setRoundState(result.state)
      setMessage(result.contained ? rounds.containmentMessage : (error ?? ''))
      if (result.state.purity >= rounds.purityGoal) onComplete()
      return
    }

    if (error) return setMessage(error)
    if (stage.meter?.limit !== undefined && dev > stage.meter.limit) return setMessage(stage.meter.error)
    if (stageIndex + 1 === stages.length) return onComplete()
    setStageIndex(stageIndex + 1) // etapa concluída fica preservada; segue para a próxima
    setMessage('')
  }

  return (
    <div className="simulation">
      {stages.length > 1 && (
        <ol className="sim-stages">
          {stages.map((st, i) => (
            <li key={st.id} aria-current={i === stageIndex ? 'step' : undefined} className={i < stageIndex ? 'is-done' : ''}>
              {st.label} {i < stageIndex && '✓'}
            </li>
          ))}
        </ol>
      )}

      <div className="sim-controls">
        {stage.sliders.map((s) => (
          <label key={s.id} className="sim-slider">
            <span className="sim-slider-label">
              {s.label} <span className="mono">({s.unit})</span>
              <span className="sim-slider-info mono">
                passo {s.step}
                {config.showTargets && ` · alvo ${format(s.target[0], s.step)} a ${format(s.target[1], s.step)}`}
              </span>
            </span>
            <input
              type="range"
              min={s.min}
              max={s.max}
              step={s.step}
              value={values[s.id]}
              aria-valuetext={`${format(values[s.id], s.step)} ${s.unit}`}
              onChange={(e) => setValue(s.id, Number(e.target.value))}
            />
            <output className="mono">
              {format(values[s.id], s.step)} {s.unit}
            </output>
          </label>
        ))}
      </div>

      <div className="sim-readouts">
        {stage.meter && <Meter label={stage.meter.label} value={dev} limit={stage.meter.limit} />}
        {rounds && (
          <>
            <Meter label={rounds.purityLabel} value={roundState.purity} />
            <Meter
              label={rounds.exposureLabel}
              value={roundState.exposure}
              limit={rounds.exposureLimit}
              unit="mSv"
            />
          </>
        )}
      </div>

      <div className="sim-footer">
        <button type="button" className="btn-primary" onClick={validate}>
          {stage.validateLabel ?? config.validateLabel}
        </button>
        <p className="sim-message" aria-live="polite">
          {message}
        </p>
      </div>
    </div>
  )
}

export default Simulation
