import { useCallback, useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import { playableCharacters } from '../../data/playableCharacters.js'
import { collectibleCards } from '../../data/collectibleCards.js'
import { useProgress } from '../../hooks/useProgress.js'
import Header from '../../components/Header/Header.jsx'
import BiographyDrawer from '../../components/BiographyDrawer/BiographyDrawer.jsx'
import CollectibleVault from '../../components/CollectibleVault/CollectibleVault.jsx'
import IsoMap from './IsoMap.jsx'
import './Map.css'

function MapPage() {
  const { id } = useParams() // "/mapa/ada-lovelace" → id = "ada-lovelace"; "/mapa" → undefined
  const navigate = useNavigate()
  const { progress, markVisited } = useProgress()
  const [filter, setFilter] = useState('all')
  const [vaultOpen, setVaultOpen] = useState(false)

  const selected = playableCharacters.find((c) => c.id === id)

  // Abrir a biografia conta como "Biografia lida".
  useEffect(() => {
    if (selected) markVisited(selected.id)
  }, [selected, markVisited])

  const closeDrawer = useCallback(() => navigate('/mapa'), [navigate])
  const closeVault = useCallback(() => setVaultOpen(false), [])

  // Endereço com id que não existe (ex.: /mapa/xyz) volta para o mapa.
  if (id && !selected) return <Navigate to="/mapa" replace />

  // Cada desafio concluído desbloqueia 1 cartão.
  const unlockedCount = Math.min(progress.completed.length, collectibleCards.length)

  return (
    <>
      <Header
        completedCount={progress.completed.length}
        unlockedCount={unlockedCount}
        total={playableCharacters.length}
        filter={filter}
        onFilter={setFilter}
        onOpenVault={() => setVaultOpen(true)}
      />

      <main className="map-page">
        <h1 className="sr-only">Mapa de exploração</h1>
        <IsoMap progress={progress} filter={filter} selectedId={selected?.id} />
      </main>

      {selected && <BiographyDrawer character={selected} onClose={closeDrawer} />}

      <CollectibleVault open={vaultOpen} onClose={closeVault} unlockedCount={unlockedCount} />
    </>
  )
}

export default MapPage
