import { useState } from 'react'
import { cellKind, initialState, isAtExit, move } from './gridRules.js'
import './Grid.css'

const kinds = {
  player: { symbol: '●', name: 'você' },
  wall: { symbol: '', name: 'parede' },
  guard: { symbol: '⚔', name: 'guarda' },
  trail: { symbol: '·', name: 'rastro' },
  exit: { symbol: '⚑', name: 'saída' },
  free: { symbol: '', name: 'livre' },
}

const arrows = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }

// Motor de travessia por turnos (Agnodice): clique em uma casa vizinha ou use as setas.
function Grid({ config, onComplete }) {
  const { level } = config
  const [state, setState] = useState(() => initialState(level))
  const range = [...Array(level.size).keys()]

  function play(to) {
    const next = move(level, state, to)
    setState(next)
    if (isAtExit(level, next)) onComplete()
  }

  function onKeyDown(e) {
    const step = arrows[e.key]
    if (!step) return
    e.preventDefault() // a seta move a personagem em vez de rolar a página
    play([state.pos[0] + step[0], state.pos[1] + step[1]])
  }

  return (
    <div className="grid-game">
      <div
        className="grid-board"
        role="group"
        aria-label="Pátio. Use as setas do teclado ou escolha uma casa vizinha."
        style={{ gridTemplateColumns: `repeat(${level.size}, 1fr)` }}
        onKeyDown={onKeyDown}
      >
        {range.flatMap((row) =>
          range.map((col) => {
            const kind = cellKind(level, state, [row, col])
            return (
              <button
                key={`${row}-${col}`}
                type="button"
                className={`grid-cell is-${kind}`}
                autoFocus={row === 0 && col === 0} // as setas já funcionam ao começar
                aria-label={`Linha ${row + 1}, coluna ${col + 1}: ${kinds[kind].name}`}
                onClick={() => play([row, col])}
              >
                {kinds[kind].symbol}
              </button>
            )
          }),
        )}
      </div>
      <p className="grid-message" aria-live="polite">
        {state.message || `Você está na linha ${state.pos[0] + 1}, coluna ${state.pos[1] + 1}`}
      </p>
      <ul className="grid-legend">
        <li>● você</li>
        <li>⚔ guarda</li>
        <li>· rastro</li>
        <li>⚑ saída</li>
        <li>▨ parede</li>
      </ul>
    </div>
  )
}

export default Grid
