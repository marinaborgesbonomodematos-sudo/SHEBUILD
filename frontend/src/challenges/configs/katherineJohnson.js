// Ficha: Katherine Johnson — Janela orbital (arquétipo Simulação / Calibração)
export default {
  archetype: 'simulation',
  objective:
    'Recalcular o ângulo de entrada e a velocidade de correção manual para encaixar a trajetória dentro da janela segura.',
  briefing: {
    summary: 'Ajuste o ângulo e o impulso para a nave entrar no corredor seguro.',
    formulaOrRule:
      'Medidor = média da distância de cada controle até o centro da sua faixa, em % de meia escala. Quanto mais perto de 0%, melhor. Aqui o medidor é a Margem de erro e o limite é 8%.',
    steps: [
      'Mova o ângulo e observe a margem de erro.',
      'Pare quando ela parar de cair.',
      'Faça o mesmo com o impulso.',
      'Clique em "Confirmar trajetória" e use o aviso para corrigir.',
    ],
    example:
      'Em uma escala de 0 a 100 com centro em 50, o valor 54 está a 4 do centro. Meia escala é 50, então o erro é 4 ÷ 50 = 8%.',
  },
  hints: [
    'Pequenas correções bastam: a janela segura é estreita nos dois controles.',
    'Deixe o ângulo levemente negativo e depois suba o impulso para um pouco acima da metade.',
  ],
  validateLabel: 'Confirmar trajetória',
  stages: [
    {
      id: 'trajetoria',
      sliders: [
        {
          id: 'angulo',
          label: 'Ângulo de correção',
          unit: '°',
          min: -15,
          max: 15,
          step: 0.5,
          target: [-3.5, -1],
          errorLow: 'Ângulo íngreme demais',
          errorHigh: 'Ângulo raso demais: tendência de ricochete',
        },
        {
          id: 'impulso',
          label: 'Impulso de ajuste',
          unit: 'm/s',
          min: 0,
          max: 120,
          step: 1,
          target: [68, 76],
          errorLow: 'Impulso baixo demais',
          errorHigh: 'Correção excessiva',
        },
      ],
      meter: { label: 'Margem de erro', limit: 8, error: 'Trajetória fora do corredor seguro' },
    },
  ],
  concept:
    'Em mecânica orbital, pequenas diferenças iniciais amplificam ao longo do trajeto. Conferir modelos automatizados com cálculo independente é uma prática clássica de engenharia crítica.',
}
