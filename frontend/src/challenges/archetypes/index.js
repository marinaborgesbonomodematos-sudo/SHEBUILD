// Motores de desafio. O "archetype" de cada config escolhe o motor.
// Workbench também atende Ada, Hamilton e Bettisia: a mecânica delas é preencher lacunas e validar.
import Workbench from './Workbench/Workbench.jsx'
import Simulation from './Simulation/Simulation.jsx'
import Grid from './Grid/Grid.jsx'
import Rotation from './Rotation/Rotation.jsx'

export const archetypes = {
  workbench: Workbench,
  simulation: Simulation,
  grid: Grid,
  rotation: Rotation,
}
