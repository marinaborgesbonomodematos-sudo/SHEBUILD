// Ficha: Merit-Ptah — Inventário sob pressão (arquétipo Bancada / Associação)
export default {
  archetype: 'workbench',
  objective:
    'Montar 3 fórmulas de bancada com os reagentes e a ordem corretos antes que o mensageiro encerre o prazo.',
  validateLabel: 'Selar dose',
  progressLabel: 'Doses seladas',
  maxPerSlot: 3, // a usuária coloca de 2 a 3 fichas por fórmula
  timeLimit: 120, // TODO (Marina): tempo em segundos não definido na ficha
  timeoutMessage: 'O mensageiro chegou e pede uma nova tentativa. As doses já seladas continuam valendo.',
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
