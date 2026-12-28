// Projeção isométrica 2:1: transforma um ponto 3D da "grade" (x, y, z) em um ponto 2D da tela.
// x anda para a direita-baixo, y para a esquerda-baixo, z sobe.
export const project = (x, y, z) => [x - y, (x + y) / 2 - z]

// Lista de [x, y] → texto do atributo "points" do <polygon>: "x,y x,y ..."
export const toPoints = (pts) => pts.map(([x, y]) => `${x},${y}`).join(' ')

// As 3 faces visíveis de uma caixa que começa em (x, y, z) e mede dx × dy × dz.
export function isoBox(x, y, z, dx, dy, dz) {
  const x1 = x + dx
  const y1 = y + dy
  const z1 = z + dz
  return {
    top: [project(x, y, z1), project(x1, y, z1), project(x1, y1, z1), project(x, y1, z1)],
    left: [project(x, y1, z1), project(x1, y1, z1), project(x1, y1, z), project(x, y1, z)],
    right: [project(x1, y, z1), project(x1, y1, z1), project(x1, y1, z), project(x1, y, z)],
  }
}

// viewBox que enquadra todos os pontos, com uma margem.
export function viewBoxOf(points, pad = 10) {
  const xs = points.map(([x]) => x)
  const ys = points.map(([, y]) => y)
  const minX = Math.min(...xs) - pad
  const minY = Math.min(...ys) - pad
  return `${minX} ${minY} ${Math.max(...xs) + pad - minX} ${Math.max(...ys) + pad - minY}`
}
