import { Link } from 'react-router'
import { eras } from '../../data/eras.js'
import { stemFilters } from '../../data/labels.js'
import './Header.css'

// Rola a página até a ala da era (o <g id="ala-..."> do IsoMap).
function jumpToEra(id) {
  document.getElementById(`ala-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

// HUD do mapa: contadores, filtro STEM e salto rápido por era.
function Header({ completedCount, unlockedCount, total, filter, onFilter, onOpenVault }) {
  return (
    <header className="map-hud">
      <div className="hud-row">
        <Link to="/" className="hud-home">SHEBUILD</Link>

        <p className="hud-counter">
          Desafios <span className="mono">{completedCount} / {total}</span>
        </p>

        <button type="button" className="hud-vault" onClick={onOpenVault}>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <ellipse cx="10" cy="4" rx="7" ry="2.5" />
            <path d="M3 4v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V4M3 10c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
          </svg>
          Acervo <span className="mono">{unlockedCount} / {total}</span>
        </button>

        <div className="hud-filter" role="group" aria-label="Filtrar por área STEM">
          {stemFilters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              aria-label={f.name}
              title={f.name}
              onClick={() => onFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <Link to="/pitch">Pitch</Link>
      </div>

      <nav className="hud-eras" aria-label="Ir para a era">
        {eras.map((era) => (
          <button key={era.id} type="button" data-era={era.id} onClick={() => jumpToEra(era.id)}>
            {era.name}
          </button>
        ))}
      </nav>
    </header>
  )
}

export default Header
