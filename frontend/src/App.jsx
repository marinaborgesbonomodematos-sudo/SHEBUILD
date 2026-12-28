import { Routes, Route, Navigate } from 'react-router'
import Landing from './pages/Landing/Landing.jsx'
import MapPage from './pages/Map/Map.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/mapa/:id?" element={<MapPage />} />
      {/* Qualquer endereço desconhecido volta para a landing */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
