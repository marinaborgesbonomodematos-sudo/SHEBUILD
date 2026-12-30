// Ficha: Marie Curie — Isolamento térmico/radioativo (arquétipo Simulação / Calibração)
export default {
  archetype: 'simulation',
  objective:
    'Ajustar temperatura e blindagem do processo de refino para concentrar a fração ativa sem estourar o medidor de exposição.',
  briefing: {
    summary: 'Refine o minério em rodadas até a concentração chegar a 100%, sem passar do teto de exposição.',
    formulaOrRule:
      'Rodada com os 2 controles na faixa: +25% e +8 mSv. Fora da faixa: +10% e +18 mSv. Se a rodada fosse passar de 65 mSv, há uma pausa: ela não conta e 20 mSv se dissipam.',
    steps: [
      'Ajuste a temperatura e a blindagem.',
      'Clique em "Executar etapa" para fazer uma rodada.',
      'Leia o aviso: ele diz qual controle corrigir.',
      'Repita até a concentração chegar a 100%.',
    ],
    example:
      'Uma rodada fora da faixa e uma dentro somam 10 + 25 = 35% de concentração e 18 + 8 = 26 mSv de exposição.',
  },
  hints: [
    'Rodadas dentro da faixa rendem mais e expõem menos: vale ajustar antes de executar.',
    'Leve a temperatura para perto do meio da escala e reforce a blindagem acima da metade.',
  ],
  validateLabel: 'Executar etapa',
  stages: [
    {
      id: 'refino',
      sliders: [
        { id: 'temperatura', label: 'Temperatura de extração', unit: '°C', min: 200, max: 900, step: 10, target: [520, 610], errorLow: 'Temperatura baixa demais para o turno', errorHigh: 'Temperatura alta demais para o turno' },
        { id: 'blindagem', label: 'Espessura de blindagem', unit: 'mm', min: 5, max: 80, step: 1, target: [45, 70], errorLow: 'Blindagem fina para o turno', errorHigh: 'Blindagem espessa demais para o turno' },
      ],
    },
  ],
  // Rodadas de refino.
  rounds: {
    purityLabel: 'Concentração',
    exposureLabel: 'Exposição acumulada',
    purityGoal: 100,
    purityOk: 25, // rodada com os 2 controles na faixa
    purityBad: 10, // rodada fora da faixa
    exposureOk: 8, // mSv somados por rodada na faixa
    exposureBad: 18, // mSv somados por rodada fora da faixa
    exposureLimit: 65, // teto de segurança da ficha
    containmentRecovery: 20, // mSv que se dissipam na pausa de contenção
    containmentMessage: 'Exposição acima do limite: reduza a temperatura ou reforce a blindagem',
  },
  concept:
    'Refinar materiais de alta energia exige equilíbrio constante entre rendimento e contenção de risco. A trajetória de Marie Curie evidencia o custo humano real de trabalhar sem protocolos maduros de proteção.',
}
