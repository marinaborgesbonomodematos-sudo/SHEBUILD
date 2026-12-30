// Ficha: Laura Bassi — Demonstração ao vivo (arquétipo Simulação / Calibração)
export default {
  archetype: 'simulation',
  objective:
    'Calibrar o pêndulo e os contrapesos da bancada diante da banca avaliadora até estabilizar a oscilação sem que o aparato trema demais.',
  briefing: {
    summary: 'Ajuste o fio e a massa do pêndulo até a vibração baixar e a leitura ficar estável.',
    formulaOrRule:
      'Medidor = média da distância de cada controle até o centro da sua faixa, em % de meia escala. Quanto mais perto de 0%, melhor. Aqui o medidor é a Vibração e o limite é 20%.',
    steps: [
      'Mova um controle de cada vez, com o mouse ou com as setas do teclado.',
      'Observe a Vibração: se ela cair, você está indo na direção certa.',
      'Faça o mesmo com o outro controle.',
      'Clique em "Validar leitura". Os controles ficam onde estão, para o ajuste fino.',
    ],
    example:
      'Em uma escala de 0 a 100 com centro em 50, o valor 60 está a 10 do centro. Meia escala é 50, então a distância é 10 ÷ 50 = 20%.',
  },
  hints: [
    'Mude uma variável por vez: assim você sabe qual delas causou a mudança na vibração.',
    'Comece pelo fio, perto do meio da escala, e só depois ajuste a massa até a vibração ficar mínima.',
  ],
  validateLabel: 'Validar leitura',
  stages: [
    {
      id: 'pendulo',
      sliders: [
        { id: 'comprimento', label: 'Comprimento do fio', unit: 'cm', min: 20, max: 100, step: 1, target: [55, 65] },
        {
          id: 'massa',
          label: 'Massa de referência',
          unit: 'g',
          min: 100,
          max: 500,
          step: 5,
          target: [240, 290],
          errorHigh: 'Contrapeso alto demais para o fio',
        },
      ],
      error: 'Oscilação fora do eixo',
      meter: { label: 'Vibração', limit: 20, error: 'Oscilação fora do eixo' },
    },
  ],
  concept:
    'Experimentos clássicos exigem isolar variáveis e controlar perturbações antes de defender uma conclusão. A prática de Laura Bassi mostra que credibilidade científica também passa por reprodutibilidade visível.',
}
