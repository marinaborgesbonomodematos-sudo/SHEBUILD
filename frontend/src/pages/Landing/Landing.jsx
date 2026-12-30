import { useState } from 'react'
import { Link } from 'react-router'
import { eras } from '../../data/eras.js'
import IsoTower from './IsoTower.jsx'
import './Landing.css'

const steps = ['Explore o Mapa', 'Conheça a História', 'Resolva o Desafio e Desbloqueie Registros']

function Landing() {
  // Era sob o mouse na faixa "Explore as 5 Eras" (null = nenhuma).
  const [activeEra, setActiveEra] = useState(null)

  return (
    <>
      <nav className="landing-nav" aria-label="Principal">
        <Link to="/mapa">Mapa</Link>
        <Link to="/pitch">Pitch</Link>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-text">
            <h1>SHEBUILD</h1>
            <p className="hero-subtitle">Da Antiguidade ao espaço: conheça e experimente as descobertas das mulheres que construíram as áreas STEM.</p>
            <Link className="btn-primary" to="/mapa">
              Explorar o Mapa
            </Link>
          </div>
          <IsoTower />
        </section>

        <section className="steps" aria-label="Como funciona">
          <ol>
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="eras-strip" data-era={activeEra ?? undefined}>
          <h2>Explore as 5 Eras</h2>
          <ul>
            {eras.map((era) => (
              <li
                key={era.id}
                className="era-card"
                data-era={era.id}
                onMouseEnter={() => setActiveEra(era.id)}
                onMouseLeave={() => setActiveEra(null)}
              >
                {era.name}
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="landing-footer">
        <p>{/* TODO (Marina): créditos da competição */}</p>
        <Link to="/mapa">Explorar o Mapa</Link>
      </footer>
    </>
  )
}

export default Landing
