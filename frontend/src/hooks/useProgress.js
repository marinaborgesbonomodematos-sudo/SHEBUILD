import { useCallback, useEffect, useState } from 'react'
import { playableCharacters } from '../data/playableCharacters.js'

const STORAGE_KEY = 'shebuild-progress'
const validIds = new Set(playableCharacters.map((c) => c.id))

// Lê o texto salvo no navegador. Qualquer valor estranho (editado à mão, versão antiga,
// id que não existe mais) é descartado em vez de quebrar a página.
export function loadProgress(raw) {
  const clean = (list) =>
    Array.isArray(list) ? [...new Set(list.filter((id) => validIds.has(id)))] : []
  try {
    const data = JSON.parse(raw)
    return { visited: clean(data?.visited), completed: clean(data?.completed) }
  } catch {
    return { visited: [], completed: [] }
  }
}

// Adiciona um id a uma lista do progresso, sem repetir.
const addTo = (progress, field, id) =>
  progress[field].includes(id) ? progress : { ...progress, [field]: [...progress[field], id] }

// Progresso da usuária: personagens visitadas (biografia lida) e desafios concluídos.
export function useProgress() {
  const [progress, setProgress] = useState(() => loadProgress(localStorage.getItem(STORAGE_KEY)))

  // Toda vez que o progresso muda, salva no navegador.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  }, [progress])

  const markVisited = useCallback((id) => setProgress((p) => addTo(p, 'visited', id)), [])
  const markCompleted = useCallback((id) => setProgress((p) => addTo(p, 'completed', id)), [])

  return { progress, markVisited, markCompleted }
}

// Estado visual de um totem, a partir do progresso.
export function totemState(progress, id) {
  if (progress.completed.includes(id)) return 'done'
  if (progress.visited.includes(id)) return 'read'
  return 'unvisited'
}
