import { toPoints } from '../../utils/iso.js'

// Desenha as 3 faces de uma caixa isométrica (isoBox). As cores vêm de styles/iso.css.
function IsoBlock({ box }) {
  return (
    <>
      <polygon className="iso-left" points={toPoints(box.left)} />
      <polygon className="iso-right" points={toPoints(box.right)} />
      <polygon className="iso-top" points={toPoints(box.top)} />
    </>
  )
}

export default IsoBlock
