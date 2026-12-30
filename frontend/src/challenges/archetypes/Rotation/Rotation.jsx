import { useState } from 'react'
import IsoBlock from '../../../components/IsoBlock/IsoBlock.jsx'
import { isoBox, project, toPoints, viewBoxOf } from '../../../utils/iso.js'
import './Rotation.css'

const SIZE = 100 // lado de cada plataforma
const HEIGHT = 20
const ARROW = [[-36, -7], [8, -7], [8, -22], [36, 0], [8, 22], [8, 7], [-36, 7]]

// Plataformas lado a lado: x cresce e y diminui igual, então na tela só andam para a direita.
const platformAt = (i) => ({ x: i * 110, y: -i * 110, z: 0 })
const boxAt = (i) => {
  const { x, y, z } = platformAt(i)
  return isoBox(x, y, z, SIZE, SIZE, HEIGHT)
}

// Gira a seta no "chão" da plataforma e só depois projeta na tela.
function arrowPoints(i, degrees) {
  const { x, y, z } = platformAt(i)
  const angle = (degrees * Math.PI) / 180
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)]
  return toPoints(
    ARROW.map(([ax, ay]) =>
      project(x + SIZE / 2 + ax * cos - ay * sin, y + SIZE / 2 + ax * sin + ay * cos, z + HEIGHT),
    ),
  )
}

// Motor de rotação (Hipátia): gira cada passarela de 90° em 90° até o encaixe tracejado.
function Rotation({ config, onComplete }) {
  const { pieces } = config
  const [angles, setAngles] = useState(() => pieces.map(() => 0))
  const [message, setMessage] = useState('')
  const viewBox = viewBoxOf(pieces.flatMap((_, i) => Object.values(boxAt(i)).flat()))

  function rotate(index) {
    setAngles((list) => list.map((a, i) => (i === index ? (a + 90) % 360 : a)))
    setMessage('')
  }

  function validate() {
    const wrong = pieces.filter((p, i) => angles[i] !== p.target).map((p) => p.label)
    if (wrong.length === 0) return onComplete()
    setMessage(`Rota interrompida em: ${wrong.join(', ')}`)
  }

  return (
    <div className="rotation">
      {/* Decorativo para leitores de tela: os botões abaixo dizem o ângulo atual e o do encaixe. */}
      <svg className="rot-scene" viewBox={viewBox} aria-hidden="true">
        {pieces.map((piece, i) => (
          <g key={piece.id}>
            <g className="rot-platform">
              <IsoBlock box={boxAt(i)} />
            </g>
            <polygon className="rot-arrow" points={arrowPoints(i, angles[i])} />
            <polygon className="rot-target" points={arrowPoints(i, piece.target)} />
          </g>
        ))}
      </svg>

      <div className="rot-controls">
        {pieces.map((piece, i) => (
          <button
            key={piece.id}
            type="button"
            className="shell-button"
            aria-label={`Girar ${piece.label}. Agora em ${angles[i]} graus; encaixe em ${piece.target} graus`}
            onClick={() => rotate(i)}
          >
            Girar {piece.label} · <span className="mono">{angles[i]}°</span>
          </button>
        ))}
      </div>
      <button type="button" className="btn-primary" onClick={validate}>
        {config.validateLabel}
      </button>
      <p className="rot-message" aria-live="polite">
        {message}
      </p>
    </div>
  )
}

export default Rotation
