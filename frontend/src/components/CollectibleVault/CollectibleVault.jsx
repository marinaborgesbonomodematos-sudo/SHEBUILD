import { useEffect, useRef } from 'react'
import { collectibleCards } from '../../data/collectibleCards.js'
import CharacterCard from '../CharacterCard/CharacterCard.jsx'
import './CollectibleVault.css'

// Janela do Acervo / SGBD Histórico. Usa o <dialog> nativo do HTML, que já cuida
// da tecla Esc, do fundo escurecido e de manter o foco dentro da janela.
function CollectibleVault({ open, onClose, unlockedCount }) {
  const dialogRef = useRef(null)

  // O React controla "open"; aqui sincronizamos com os métodos do <dialog>.
  useEffect(() => {
    const dialog = dialogRef.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog ref={dialogRef} className="vault" onClose={onClose} aria-labelledby="vault-title">
      <div className="vault-header">
        <h2 id="vault-title">Acervo / SGBD Histórico</h2>
        <span className="mono">
          {unlockedCount} / {collectibleCards.length}
        </span>
        <button type="button" className="drawer-close" onClick={onClose} aria-label="Fechar acervo">
          ×
        </button>
      </div>

      <ul className="vault-grid">
        {/* Cada desafio concluído desbloqueia o próximo cartão, na ordem cronológica. */}
        {collectibleCards.map((card, i) => (
          <li key={card.id}>
            <CharacterCard card={card} number={i + 1} locked={i >= unlockedCount} />
          </li>
        ))}
      </ul>
    </dialog>
  )
}

export default CollectibleVault
