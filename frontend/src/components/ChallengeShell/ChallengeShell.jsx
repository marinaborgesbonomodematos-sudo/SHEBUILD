import { Link } from 'react-router'
import './ChallengeShell.css'

// Moldura padrão dos desafios (GDD 10.2): objetivo, Rever Biografia, Reiniciar
// e, nos desafios com tempo, o modo sem timer (GDD 10.1).
function ChallengeShell({ character, config, timed, onToggleTimed, onRestart, children }) {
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
      <main className="shell-stage">{children}</main>
    </div>
  )
}

export default ChallengeShell
