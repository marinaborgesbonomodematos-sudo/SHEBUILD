import { Routes, Route, Navigate } from 'react-router'
import Landing from './pages/Landing/Landing.jsx'
import MapPage from './pages/Map/Map.jsx'
import ChallengePage from './pages/Challenge/Challenge.jsx'
import PitchPage from './pages/Pitch/Pitch.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/mapa/:id?" element={<MapPage />} />
      <Route path="/desafio/:id" element={<ChallengePage />} />
      <Route path="/pitch" element={<PitchPage />} />
      {/* Qualquer endereço desconhecido volta para a landing */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
