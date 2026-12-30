import { useState } from 'react'
import { Link } from 'react-router'
import { pitchVideoUrl } from '../../data/pitch.js'
import { videoSource } from '../../utils/video.js'
import './Pitch.css'

const video = videoSource(pitchVideoUrl)

// Página do pitch. Sem vídeo configurado, ou se o arquivo não carregar, mostra um aviso.
function PitchPage() {
  const [failed, setFailed] = useState(false)

  return (
    <main className="pitch">
      <h1>Pitch do SHEBUILD</h1>

      {video?.type === 'youtube' && (
        <iframe
          className="pitch-video"
          src={video.src}
          title="Vídeo do pitch do SHEBUILD"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="encrypted-media; picture-in-picture"
          allowFullScreen
        />
      )}
      {video?.type === 'file' && !failed && (
        <video className="pitch-video" src={video.src} controls preload="metadata" onError={() => setFailed(true)} />
      )}
      {(!video || failed) && (
        <p className="pitch-empty" role="status">
          O vídeo do pitch ainda não está disponível.
        </p>
      )}

      <nav className="pitch-links" aria-label="Principal">
        <Link className="btn-primary" to="/mapa">
          Explorar o Mapa
        </Link>
        <Link to="/">Página inicial</Link>
      </nav>
    </main>
  )
}

export default PitchPage
