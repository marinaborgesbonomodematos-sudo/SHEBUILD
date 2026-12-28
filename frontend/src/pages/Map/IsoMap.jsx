import { Link } from 'react-router'
import { eras } from '../../data/eras.js'
import { playableCharacters } from '../../data/playableCharacters.js'
import { totemStateLabel } from '../../data/labels.js'
import { totemState } from '../../hooks/useProgress.js'
import { isoBox, project, toPoints, viewBoxOf } from '../../utils/iso.js'

const ALA_SIZE = 180 // lado da plataforma de cada ala
const ALA_THICKNESS = 30 //espessura
const STEP_UP = 60 // quanto cada ala sobe em relação à anterior
const STEP_BACK = 110 // quanto cada ala recua (para o fundo)
const ZIGZAG = 160 // deslocamento lateral que alterna esquerda/direita
const PEDESTAL = { size: 22, height: 14 }

// Monta as 5 alas e a posição 3D de cada totem.
const alas = eras.map((era, k) => {
  const x = (k % 2 ? ZIGZAG : 0) - k * STEP_BACK
  const y = (k % 2 ? 0 : ZIGZAG) - k * STEP_BACK
  const z = k * STEP_UP
  const members = playableCharacters.filter((c) => c.era === era.id)
  const top = z + ALA_THICKNESS
  const totems = members.map((character, j) => {
    // Distribui os totens igualmente ao longo da plataforma.
    const tx = x + (ALA_SIZE * (j + 1)) / (members.length + 1)
    const ty = y + ALA_SIZE / 2
    const s = PEDESTAL.size
    return {
      character,
      pedestal: isoBox(tx - s / 2, ty - s / 2, top, s, s, PEDESTAL.height),
      icon: project(tx, ty, top + PEDESTAL.height + 16), // ponto onde fica o ícone, acima do pedestal
    }
  })
  return { era, platform: isoBox(x, y, z, ALA_SIZE, ALA_SIZE, ALA_THICKNESS), totems }
})

const allTotems = alas.flatMap((ala) => ala.totems)

// Trechos da linha que liga cada totem ao seguinte (ordem cronológica).
const links = allTotems.slice(1).map((to, i) => ({ from: allTotems[i], to }))

const faces = (box) => [...box.top, ...box.left, ...box.right]
const viewBox = viewBoxOf(
  [...alas.flatMap((a) => faces(a.platform)), ...allTotems.map((t) => t.icon)],
  30,
)

// Desenho de trás para frente: o que vem depois no SVG fica na frente.
const backToFront = [...alas].reverse()

function IsoBlock({ box }) {
  return (
    <>
      <polygon className="iso-left" points={toPoints(box.left)} />
      <polygon className="iso-right" points={toPoints(box.right)} />
      <polygon className="iso-top" points={toPoints(box.top)} />
    </>
  )
}

// progress: { visited, completed } | filter: 'all' ou letra STEM | selectedId: personagem aberta
function IsoMap({ progress, filter, selectedId }) {
  const isShown = (c) => filter === 'all' || c.stem.includes(filter)

  return (
    // Sem role="img": o SVG tem links dentro, e "img" os esconderia dos leitores de tela.
    <svg className="iso-map" viewBox={viewBox}>
      {backToFront.map(({ era, platform }) => (
        <g key={era.id} id={`ala-${era.id}`} className="ala" data-era={era.id}>
          <IsoBlock box={platform} />
        </g>
      ))}

      {links.map(({ from, to }) => (
        <line
          key={to.character.id}
          // A linha acende quando o totem de origem foi concluído (só visual, nada é bloqueado).
          className={progress.completed.includes(from.character.id) ? 'totem-link is-lit' : 'totem-link'}
          data-era={from.character.era}
          x1={from.icon[0]}
          y1={from.icon[1]}
          x2={to.icon[0]}
          y2={to.icon[1]}
        />
      ))}

      {backToFront.map(({ era, totems }) => (
        <g key={era.id} data-era={era.id}>
          {totems.filter(({ character }) => isShown(character)).map(({ character, pedestal, icon }) => {
            const state = totemState(progress, character.id)
            const [cx, cy] = icon
            return (
              <Link
                key={character.id}
                to={`/mapa/${character.id}`}
                className={`totem is-${state}`}
                aria-label={`${character.name}, ${character.period}. ${totemStateLabel[state]}`}
                aria-current={character.id === selectedId ? 'true' : undefined}
              >
                <title>{character.name}</title>
                <IsoBlock box={pedestal} />
                {/* Provisório: anel no lugar do ícone da era */}
                <circle className="totem-ring" cx={cx} cy={cy} r="9" />
                {state === 'done' && (
                  <polyline
                    className="totem-check"
                    points={toPoints([[cx - 4, cy], [cx - 1, cy + 3], [cx + 4, cy - 3]])}
                  />
                )}
              </Link>
            )
          })}
        </g>
      ))}
    </svg>
  )
}

export default IsoMap
