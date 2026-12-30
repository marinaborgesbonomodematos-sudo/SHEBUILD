const same = (a, b) => a[0] === b[0] && a[1] === b[1]
const includes = (cells, cell) => cells.some((c) => same(c, cell))

export const initialState = (level) => ({ pos: level.start, trail: [], message: '' })

// O que existe em uma casa, para desenhar e descrever o tabuleiro.
export function cellKind(level, state, cell) {
  if (same(state.pos, cell)) return 'player'
  if (includes(level.walls, cell)) return 'wall'
  if (includes(level.guards, cell)) return 'guard'
  if (state.trail.some((t) => same(t.cell, cell))) return 'trail'
  if (same(level.exit, cell)) return 'exit'
  return 'free'
}

// Uma jogada. Toda tentativa em casa vizinha gasta 1 turno, mesmo bloqueada:
// assim o rastro sempre some e ninguém fica preso em um beco.
export function move(level, state, to) {
  const isInside = to.every((n) => n >= 0 && n < level.size)
  const distance = Math.abs(to[0] - state.pos[0]) + Math.abs(to[1] - state.pos[1])
  if (!isInside || distance !== 1) return { ...state, message: 'Escolha uma casa vizinha, dentro do pátio' }

  const kind = cellKind(level, state, to)
  if (kind === 'guard') return { ...initialState(level), message: 'Um guarda viu você: de volta à entrada' }

  const trail = state.trail.map((t) => ({ ...t, turns: t.turns - 1 })).filter((t) => t.turns > 0)
  if (kind === 'wall') return { ...state, trail, message: 'Parede: tente outra direção' }
  if (kind === 'trail') return { ...state, trail, message: 'Seu rastro ainda está aqui: espere ele sumir' }
  return { pos: to, trail: [...trail, { cell: state.pos, turns: level.trailTurns }], message: '' }
}

export const isAtExit = (level, state) => same(level.exit, state.pos)
