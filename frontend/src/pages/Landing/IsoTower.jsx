import { eras } from '../../data/eras.js'
import { isoBox, toPoints, viewBoxOf } from '../../utils/iso.js'

const HEIGHT = 40 // altura (espessura) de cada patamar

// Patamar 0 (Antiguidade) é a base; cada era seguinte fica em cima (z maior) e um pouco menor.
const tower = eras.map((era, i) => {
  const w = 160 - i * 25 // lado do patamar
  return { era: era.id, faces: isoBox(-w / 2, -w / 2, i * HEIGHT, w, w, HEIGHT) }
})

// O viewBox é calculado a partir dos pontos: muda as medidas e o enquadramento acompanha.
const viewBox = viewBoxOf(tower.flatMap(({ faces }) => [...faces.top, ...faces.left, ...faces.right]))

function IsoTower() {
  return (
    // Decorativo: aria-hidden faz leitores de tela ignorarem o desenho.
    <svg className="iso-tower" viewBox={viewBox} aria-hidden="true">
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
