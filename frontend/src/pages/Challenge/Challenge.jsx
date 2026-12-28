import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { playableCharacters } from '../../data/playableCharacters.js'
import { collectibleCards } from '../../data/collectibleCards.js'
import { challengeConfigs } from '../../challenges/configs/index.js'
import { archetypes } from '../../challenges/archetypes/index.js'
import { useProgress } from '../../hooks/useProgress.js'
import ChallengeShell from '../../components/ChallengeShell/ChallengeShell.jsx'
import './Challenge.css'

function ChallengePage() {
  const { id } = useParams()
  const { progress, markCompleted } = useProgress()
  const [attempt, setAttempt] = useState(0) // mudar a "key" do motor o recria do zero = Reiniciar
  const [timed, setTimed] = useState(true)
  const [result, setResult] = useState(null) // preenchido ao vencer

  const index = playableCharacters.findIndex((c) => c.id === id)
  const character = playableCharacters[index]
  const config = challengeConfigs[id]
  if (!character || !config) return <Navigate to="/mapa" replace />

  const Engine = archetypes[config.archetype]
  const next = playableCharacters[(index + 1) % playableCharacters.length]

  function handleComplete() {
    const isNew = !progress.completed.includes(id)
    // Só a 1ª conclusão de cada desafio desbloqueia um cartão novo.
    setResult({ newCard: isNew ? collectibleCards[progress.completed.length] : null })
    markCompleted(id)
  }

  function restart() {
    setResult(null)
    setAttempt((a) => a + 1)
  }

  return (
    <ChallengeShell
      character={character}
      config={config}
      timed={timed}
      onToggleTimed={() => setTimed((t) => !t)}
      onRestart={restart}
    >
      {result ? (
        <section className="challenge-complete" aria-live="polite">
          <h2>Desafio concluído</h2>
          <p className="complete-concept">{config.concept}</p>
          {result.newCard && (
            <p className="complete-card">
              Novo registro desbloqueado no Acervo: <strong>{result.newCard.name}</strong>
            </p>
          )}
          <div className="complete-actions">
            <Link className="btn-primary" to={`/mapa/${next.id}`}>
              Próxima personagem: {next.name}
            </Link>
            <Link className="shell-button" to="/mapa">
              Voltar ao mapa
            </Link>
          </div>
        </section>
      ) : (
        <Engine key={attempt} config={config} timed={timed} onComplete={handleComplete} />
      )}
    </ChallengeShell>
  )
}

export default ChallengePage
