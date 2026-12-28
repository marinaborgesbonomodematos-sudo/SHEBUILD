import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { sourceLabel } from '../../data/labels.js'
import { challengeConfigs } from '../../challenges/configs/index.js'
import './BiographyDrawer.css'

// Painel lateral com a biografia. O mapa continua visível atrás dele.
function BiographyDrawer({ character, onClose }) {
  const titleRef = useRef(null)

  // Ao abrir (ou trocar de personagem), leva o foco para o título: quem usa teclado
  // ou leitor de tela "chega" ao painel em vez de ficar perdido no mapa.
  useEffect(() => {
    titleRef.current?.focus()
  }, [character.id])

  // Tecla Esc fecha o painel (a menos que o Acervo esteja aberto por cima).
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && !document.querySelector('dialog[open]')) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey) // limpeza ao fechar
  }, [onClose])

  return (
    <aside className="bio-drawer" data-era={character.era} aria-labelledby="bio-title">
      <button type="button" className="drawer-close" onClick={onClose} aria-label="Fechar biografia">
        ×
      </button>

      <p className="bio-period mono">{character.period}</p>
      <h2 id="bio-title" ref={titleRef} tabIndex={-1}>
        {character.name}
      </h2>
      <p className="bio-area">{character.area}</p>
      <span className={`source-tag is-${character.source}`}>{sourceLabel[character.source]}</span>

      <p className="bio-text">{character.bio}</p>

      <p className="bio-activity">
        <span className="mono">Atividade</span> {character.activity}
      </p>
      {challengeConfigs[character.id] ? (
        <Link className="btn-primary" to={`/desafio/${character.id}`}>
          Iniciar Atividade
        </Link>
      ) : (
        <button type="button" className="btn-primary" disabled>
          Iniciar Atividade
        </button>
      )}
    </aside>
  )
}

export default BiographyDrawer
