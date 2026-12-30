// Ficha: Merit-Ptah — Inventário sob pressão (arquétipo Bancada / Associação)
export default {
  archetype: 'workbench',
  objective:
    'Montar 3 fórmulas de bancada com os reagentes corretos antes que o mensageiro encerre o prazo.',
  briefing: {
    summary: 'Você está na bancada e precisa preparar 3 fórmulas. Cada uma leva exatamente 2 ingredientes.',
    formulaOrRule:
      'Fórmula certa = os 2 ingredientes corretos, sem nenhum a mais. A ordem não importa.',
    steps: [
      'Escolha uma fórmula da lista.',
      'Clique em 2 das 4 opções.',
      'Clique em "Selar dose" para conferir.',
      'Se errar, leia o aviso e tente outro par: o que já foi selado continua valendo.',
    ],
    example:
      'Se uma receita pedisse A + B e você colocasse só A, o aviso seria "Falta componente". Com A + C, seria "Conflito de base". Com A + B, em qualquer ordem, a dose é selada.',
  },
  validateLabel: 'Selar dose',
  progressLabel: 'Doses seladas',
  maxPerSlot: 3, // a usuária coloca de 2 a 3 fichas por fórmula
  timeLimit: 120, // segundos; a ordem dos ingredientes não importa
  timeoutMessage:
    'O mensageiro bateu à porta antes do fim da rodada. As doses já seladas continuam salvas — ajuste o ritmo e tente de novo.',
  hints: [
    'Cada fórmula pede um par compatível com a função do preparo; o que sobra na mesa é distração.',
    'Comece pela Fórmula 1 e separe os dois itens que combinam com a base do papiro antes de selar.',
  ],
  slots: [
    {
      id: 'unguento',
      label: 'Fórmula 1 (Unguento base)',
      answer: ['resina', 'oleo-gergelim'],
      options: [
        { id: 'resina', label: 'Resina' },
        { id: 'oleo-gergelim', label: 'Óleo de gergelim' },
        { id: 'sal-mineral', label: 'Sal mineral' },
        { id: 'cinza', label: 'Cinza' },
      ],
      wrongMessage: 'Conflito de base',
      missingMessage: 'Falta componente',
    },
    {
      id: 'compressa',
      label: 'Fórmula 2 (Compressa fria)',
      answer: ['argila-nilo', 'agua-fontes'],
      options: [
        { id: 'argila-nilo', label: 'Argila do Nilo' },
        { id: 'agua-fontes', label: 'Água de fontes' },
        { id: 'resina', label: 'Resina' },
        { id: 'enxofre', label: 'Enxofre' },
      ],
      wrongMessage: 'Conflito de base',
      missingMessage: 'Falta componente',
    },
    {
      id: 'cataplasma',
      label: 'Fórmula 3 (Cataplasma)',
      answer: ['mel', 'folhas-secas'],
      options: [
        { id: 'mel', label: 'Mel' },
        { id: 'folhas-secas', label: 'Folhas secas' },
        { id: 'sal-mineral', label: 'Sal mineral' },
        { id: 'cinza', label: 'Cinza' },
      ],
      wrongMessage: 'Conflito de base',
      missingMessage: 'Falta componente',
    },
  ],
  concept:
    'Preparações práticas dependem de proporção, compatibilidade de materiais e registro replicável. Mesmo quando a documentação antiga é fragmentada ou disputada, a lógica de testar misturas e observar efeitos antecipa o método experimental.',
}
