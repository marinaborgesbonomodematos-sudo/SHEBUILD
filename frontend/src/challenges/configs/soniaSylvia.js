// Ficha: Sônia Guimarães & Sylvia dos Anjos — Dupla de travessia (arquétipo Simulação / Calibração)
export default {
  archetype: 'simulation',
  objective:
    'Sintonizar o canal espectral da amostra (Sônia) e, em seguida, calibrar a leitura sísmica das camadas profundas (Sylvia).',
  briefing: {
    summary: 'São 2 etapas: primeiro o sinal espectral de Sônia, depois a leitura sísmica de Sylvia.',
    formulaOrRule:
      'Etapa certa = os 2 controles dentro da faixa-alvo mostrada ao lado de cada um.',
    steps: [
      'Leia a faixa-alvo de cada controle.',
      'Mova os 2 controles até entrarem na faixa. O Desalinhamento ajuda: menor é melhor.',
      'Clique em "Validar etapa".',
      'Repita na etapa 2: a primeira fica guardada.',
    ],
    example:
      'Se o alvo fosse de 10 a 20, o valor 25 estaria fora e o valor 15 estaria bem no centro.',
  },
  hints: [
    'Os dois sinais são indiretos: o Desalinhamento diz se você está se aproximando do alvo.',
    'Use a faixa-alvo ao lado de cada controle e mire no centro dela.',
  ],
  validateLabel: 'Validar etapa',
  showTargets: true, // mostra a faixa-alvo ao lado de cada controle
  stages: [
    {
      id: 'espectro',
      label: 'Etapa 1: Espectro',
      sliders: [
        { id: 'frequencia', label: 'Frequência de varredura', unit: 'THz', min: 100, max: 900, step: 5, target: [430, 490] },
        { id: 'ganho', label: 'Ganho de sinal', unit: 'dB', min: 0, max: 40, step: 1, target: [18, 24] },
      ],
      error: 'Pico fora da banda',
      meter: { label: 'Desalinhamento' }, // só informativo (a ficha não define limite)
    },
    {
      id: 'sismica',
      label: 'Etapa 2: Sísmica',
      sliders: [
        { id: 'profundidade', label: 'Janela de profundidade', unit: 'km', min: 1, max: 10, step: 0.2, target: [5.2, 6.4] },
        { id: 'contraste', label: 'Contraste de impedância', unit: '%', min: 10, max: 100, step: 2, target: [62, 76] },
      ],
      error: 'Interface de camada indefinida',
      meter: { label: 'Desalinhamento' },
    },
  ],
  concept:
    'Tanto a física de materiais quanto a geofísica dependem de interpretar sinais indiretos com rigor de escala. Reunir Sônia e Sylvia conecta fronteiras institucionais e leitura científica do território brasileiro.',
}
