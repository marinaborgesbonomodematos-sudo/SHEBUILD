import { eras } from '../../data/eras.js'

const CX = 200 // centro horizontal do desenho
const BASE_Y = 400 // onde fica a parte de baixo do primeiro patamar
const HEIGHT = 40 // altura (espessura) de cada patamar

// Transforma uma lista de [x, y] no texto que o atributo "points" espera: "x,y x,y ..."
const toPoints = (pts) => pts.map(([x, y]) => `${x},${y}`).join(' ')

// Calcula os 3 polígonos de um bloco isométrico.
// ty = y do vértice de cima do losango; w = meia-largura; h = altura.
function blockFaces(ty, w, h) {
  const top = [[CX, ty], [CX + w, ty + w / 2], [CX, ty + w], [CX - w, ty + w / 2]]
  const left = [[CX - w, ty + w / 2], [CX, ty + w], [CX, ty + w + h], [CX - w, ty + w / 2 + h]]
  const right = [[CX, ty + w], [CX + w, ty + w / 2], [CX + w, ty + w / 2 + h], [CX, ty + w + h]]
  return { top, left, right }
}

// Patamar 0 (Antiguidade) é a base; cada era seguinte fica em cima, um pouco menor.
function buildTower() {
  const blocks = []
  let prev = null
  eras.forEach((era, i) => {
    const w = 160 - i * 25
    const ty = prev
      ? prev.ty + prev.w / 2 - w / 2 - HEIGHT // apoia no centro do topo do patamar de baixo
      : BASE_Y - w - HEIGHT
    blocks.push({ era: era.id, ty, w, faces: blockFaces(ty, w, HEIGHT) })
    prev = { ty, w }
  })
  return blocks
}

const tower = buildTower()

function IsoTower() {
  return (
    // Decorativo: aria-hidden faz leitores de tela ignorarem o desenho.
    <svg className="iso-tower" viewBox="30 80 340 330" aria-hidden="true">
      {tower.map(({ era, faces }) => (
        <g key={era} data-era={era}>
          <polygon className="iso-left" points={toPoints(faces.left)} />
          <polygon className="iso-right" points={toPoints(faces.right)} />
          <polygon className="iso-top" points={toPoints(faces.top)} />
        </g>
      ))}
    </svg>
  )
}

export default IsoTower
