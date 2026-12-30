import { useEffect, useRef, useState } from 'react'
import { checkSlot } from './checkSlot.js'
import './Workbench.css'

// Embaralha uma cópia da lista (Fisher–Yates), para a resposta certa não ficar sempre em 1º.
function shuffle(list) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// Motor do arquétipo Bancada / Associação: lacunas + opções + validar.
// config: arquivo de challenges/configs | timed: timer ligado? | onComplete: chamado ao vencer
function Workbench({ config, timed, onComplete }) {
  const { slots } = config
  const [options] = useState(() => Object.fromEntries(slots.map((s) => [s.id, shuffle(s.options)])))
  const [placed, setPlaced] = useState(() => Object.fromEntries(slots.map((s) => [s.id, []])))
  const [locked, setLocked] = useState([]) // lacunas já certas
  const [errors, setErrors] = useState({}) // lacuna → mensagem de erro
  const [activeId, setActiveId] = useState(slots[0].id)
  const [timeLeft, setTimeLeft] = useState(config.timeLimit)
  const [notice, setNotice] = useState('')

  const active = slots.find((s) => s.id === activeId)
  const max = config.maxPerSlot ?? 1

  // Timer: desconta 1 por segundo enquanto estiver ligado. O ref guarda o valor "vivo"
  // entre os ticks; o estado (timeLeft) só serve para mostrar na tela.
  const timeRef = useRef(config.timeLimit)
  useEffect(() => {
    if (!config.timeLimit || !timed) return
    const interval = setInterval(() => {
      timeRef.current -= 1
      if (timeRef.current <= 0) {
        // Tempo esgotado: avisa e recomeça o relógio, sem apagar o que já foi travado.
        timeRef.current = config.timeLimit
        setNotice(config.timeoutMessage)
      }
      setTimeLeft(timeRef.current)
    }, 1000)
    return () => clearInterval(interval) // limpeza: para o relógio ao sair ou desligar o timer
  }, [config.timeLimit, config.timeoutMessage, timed])

  // Coloca ou tira uma opção de uma lacuna.
  function toggleOption(slotId, optionId) {
    if (locked.includes(slotId)) return
    setErrors((e) => ({ ...e, [slotId]: undefined }))
    setPlaced((p) => {
      const current = p[slotId]
      if (current.includes(optionId)) return { ...p, [slotId]: current.filter((id) => id !== optionId) }
      if (max === 1) return { ...p, [slotId]: [optionId] } // lacuna de 1 item: troca
      if (current.length >= max) return p
      return { ...p, [slotId]: [...current, optionId] }
    })
  }

  function validate() {
    const newErrors = {}
    const newLocked = [...locked]
    const newPlaced = { ...placed }
    for (const slot of slots) {
      if (locked.includes(slot.id) || placed[slot.id].length === 0) continue // vazias não contam
      const error = checkSlot(slot, placed[slot.id])
      if (error) {
        newErrors[slot.id] = error
        newPlaced[slot.id] = [] // os itens voltam para a bandeja
      } else {
        newLocked.push(slot.id)
      }
    }
    setErrors(newErrors)
    setPlaced(newPlaced)
    setLocked(newLocked)
    setNotice('')
    if (newLocked.length === slots.length) {
      onComplete()
      return
    }
    // Vai para a próxima lacuna que ainda não está certa.
    const next = slots.find((s) => !newLocked.includes(s.id))
    if (locked.length !== newLocked.length && next) setActiveId(next.id)
  }

  const labelOf = (slot, id) => slot.options.find((o) => o.id === id)?.label
  const progress = config.progressAsPercent
    ? `${Math.round((locked.length / slots.length) * 100)}%`
    : `${locked.length} / ${slots.length}`

  return (
    <div className="workbench">
      <section className="wb-slots" aria-label="Lacunas">
        {slots.map((slot) => {
          const isLocked = locked.includes(slot.id)
          return (
            <div
              key={slot.id}
              className={`wb-slot${slot.id === activeId ? ' is-active' : ''}${isLocked ? ' is-locked' : ''}${errors[slot.id] ? ' has-error' : ''}`}
            >
              <button
                type="button"
                className="wb-slot-title"
                onClick={() => setActiveId(slot.id)}
                aria-pressed={slot.id === activeId}
                disabled={isLocked}
              >
                {slot.tag && <span className="wb-tag mono">[{slot.tag}] </span>}
                {slot.label} {isLocked && <span aria-label="correta">✓</span>}
              </button>
              <ul className="wb-placed">
                {!isLocked && placed[slot.id].map((id) => (
                  <li key={id}>
                    <button
                      type="button"
                      className="wb-chip"
                      onClick={() => toggleOption(slot.id, id)}
                      aria-label={`Remover ${labelOf(slot, id)}`}
                    >
                      {labelOf(slot, id)} ×
                    </button>
                  </li>
                ))}
                {isLocked &&
                  slot.answer.map((id) => (
                    <li key={id} className="wb-chip is-locked">
                      {labelOf(slot, id)}
                    </li>
                  ))}
              </ul>
              {errors[slot.id] && <p className="wb-error">{errors[slot.id]}</p>}
            </div>
          )
        })}
      </section>

      <section className="wb-options" aria-label={`Opções para ${active.label}`}>
        <h3>{active.label}</h3>
        <div className="wb-option-list">
          {options[activeId].map((option) => (
            <button
              key={option.id}
              type="button"
              className="wb-option"
              aria-pressed={placed[activeId].includes(option.id)}
              disabled={locked.includes(activeId)}
              onClick={() => toggleOption(activeId, option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </section>

      <footer className="wb-footer">
        <p className="mono">
          {config.progressLabel}: {progress}
        </p>
        {config.timeLimit && timed && (
          <p className="mono wb-timer" aria-live="off">
            ⏳ {timeLeft}s
          </p>
        )}
        <button type="button" className="btn-primary" onClick={validate}>
          {config.validateLabel}
        </button>
        {/* aria-live: leitores de tela anunciam o aviso quando ele aparece */}
        <p className="wb-notice" aria-live="polite">
          {notice}
        </p>
      </footer>
    </div>
  )
}

export default Workbench
