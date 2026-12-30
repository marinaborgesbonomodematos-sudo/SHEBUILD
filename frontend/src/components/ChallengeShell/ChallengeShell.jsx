import { useState } from 'react'
import { Link } from 'react-router'
import './ChallengeShell.css'

// Moldura padrão dos desafios (GDD 10.2): objetivo, Rever Biografia, guia, dica em 2 níveis,
// Reiniciar e, nos desafios com tempo, o modo sem timer (GDD 10.1).
function ChallengeShell({ character, config, timed, onToggleTimed, onRestart, onOpenGuide, children }) {
  const [hintLevel, setHintLevel] = useState(0) // 0 = fechada, 1 = conceito, 2 = passo prático
  const hints = config.hints ?? []

  return (
    <div className="challenge-shell" data-era={character.era}>
      <header className="shell-bar">
        <div className="shell-heading">
          <p className="mono shell-kicker">
            {character.name} · {character.activity}
          </p>
          <h1 className="shell-objective">{config.objective}</h1>
        </div>
        <div className="shell-actions">
          <Link className="shell-button" to={`/mapa/${character.id}`}>
            Rever Biografia
          </Link>
          {onOpenGuide && (
            <button type="button" className="shell-button" onClick={onOpenGuide}>
              Como resolver / Guia
            </button>
          )}
          {hints.length > 0 && (
            <button
              type="button"
              className="shell-button"
              aria-expanded={hintLevel > 0}
              aria-controls="shell-hint"
              aria-label="Dica"
              onClick={() => setHintLevel((l) => (l > 0 ? 0 : 1))}
            >
              ?
            </button>
          )}
          {config.timeLimit && (
            <button type="button" className="shell-button" aria-pressed={!timed} onClick={onToggleTimed}>
              Modo sem timer
            </button>
          )}
          <button type="button" className="shell-button" onClick={onRestart}>
            Reiniciar
          </button>
        </div>
      </header>

      {hintLevel > 0 && (
        <aside id="shell-hint" className="shell-hint" aria-live="polite">
          <p>
            <span className="mono">Dica 1</span> {hints[0]}
          </p>
          {hintLevel === 2 && hints[1] && (
            <p>
              <span className="mono">Dica 2</span> {hints[1]}
            </p>
          )}
          {hintLevel === 1 && hints[1] && (
            <button type="button" className="shell-button" onClick={() => setHintLevel(2)}>
              Ver passo prático
            </button>
          )}
        </aside>
      )}

      <main className="shell-stage">{children}</main>
    </div>
  )
}

export default ChallengeShell
