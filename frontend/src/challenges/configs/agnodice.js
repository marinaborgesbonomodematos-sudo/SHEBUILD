// Ficha: Agnodice — Troca de camada (grid). Posições em [linha, coluna], de 0 a 3.
export default {
  archetype: 'grid',
  objective: 'Atravessar o pátio até a saída sem encontrar os guardas nem pisar nos próprios rastros recentes.',
  briefing: {
    summary: 'Leve Agnodice da entrada até a saída do pátio, uma casa por vez. O pátio dividido em casas é uma abstração do jogo, não um registro histórico.',
    formulaOrRule:
      'Cada tentativa de passo gasta 1 turno. A casa de onde você saiu fica fechada por 2 turnos.',
    steps: [
      'Ande com as setas do teclado ou clicando em uma casa vizinha (sem diagonal).',
      'Desvie das paredes e dos guardas: ser vista leva você de volta à entrada.',
      'Se o seu rastro bloquear o caminho, tente de novo: cada tentativa gasta 1 turno e ele some.',
      'Chegue à bandeira para concluir.',
    ],
    example:
      'Você sai da casa 1 e vai para a casa 2. A casa 1 fica fechada. Depois de 2 turnos, o rastro some e dá para passar por ela outra vez.',
  },
  hints: [
    'O rastro some com o tempo: o caminho que você acabou de fazer fica fechado por 2 turnos.',
    'Pela esquerda o pátio não tem saída. Siga primeiro pela linha de cima.',
  ],
  level: {
    size: 4,
    start: [0, 0],
    exit: [3, 3],
    walls: [[1, 1], [2, 2]],
    // Provisório: o guarda de [0, 3] estava em [0, 2] na ficha, posição que não deixa caminho até a saída.
    guards: [[0, 3], [3, 1]],
    trailTurns: 2,
  },
  concept:
    'O episódio de Agnodice deve ser lido como tradição literária/histórica: uma mulher que teria burlado restrições para estudar anatomia e atender pacientes.',
}
