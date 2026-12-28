import { sourceLabel } from '../../data/labels.js'
import './CharacterCard.css'

// Cartão do Acervo. Bloqueado, mostra só o número do registro.
function CharacterCard({ card, number, locked }) {
  const label = String(number).padStart(2, '0') // 1 → "01"

  if (locked) {
    return (
      <article className="char-card is-locked" aria-label={`Registro ${label}: bloqueado`}>
        <span className="card-number mono">{label}</span>
        <p>Bloqueado</p>
      </article>
    )
  }

  return (
    <article className="char-card">
      <span className="card-number mono">{label}</span>
      <h3>{card.name}</h3>
      <p className="card-meta">
        <span className="mono">{card.period}</span> · {card.area}
      </p>
      <span className={`source-tag is-${card.source}`}>{sourceLabel[card.source]}</span>
      <p className="card-contribution">{card.contribution}</p>
      <p>{card.bio}</p>
    </article>
  )
}

export default CharacterCard
