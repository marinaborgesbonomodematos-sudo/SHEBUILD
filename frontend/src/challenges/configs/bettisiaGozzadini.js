// Ficha: Bettisia Gozzadini — Ocupar o púlpito. Usa o motor Workbench: escolher 2 objeções entre 4.
export default {
  archetype: 'workbench',
  objective: 'Escolher as 2 objeções jurídicas válidas durante a sabatina acadêmica.',
  briefing: {
    summary: 'A banca está questionando Bettisia. Entre 4 objeções, só 2 são válidas.',
    formulaOrRule:
      'Resposta certa = as 2 objeções válidas juntas. A ordem não importa.',
    steps: [
      'Leia as 4 objeções com calma.',
      'Clique nas 2 que se apoiam em critério jurídico ou mérito.',
      'Clique em "Apresentar objeções".',
      'Se errar, leia o aviso e escolha de novo.',
    ],
    example:
      'Se só as objeções 1 e 2 fossem válidas, escolher 1 e 3 seria recusado, e escolher apenas a 1 mostraria "Falta uma objeção".',
  },
  validateLabel: 'Apresentar objeções',
  progressLabel: 'Sabatina vencida',
  maxPerSlot: 2,
  hints: [
    'Separe critério jurídico e mérito de hábito ou ataque à pessoa.',
    "Selecione 'Precedente de capacidade técnica comprovada' e 'Leitura literal da norma sem veto expresso'.",
  ],
  slots: [
    {
      id: 'objecoes',
      label: 'Objeções escolhidas',
      answer: ['precedente', 'norma'],
      options: [
        { id: 'precedente', label: 'Precedente de capacidade técnica comprovada' },
        { id: 'costume', label: 'Costume local de exclusão' },
        { id: 'norma', label: 'Leitura literal da norma sem veto expresso' },
        { id: 'reputacao', label: 'Reputação pessoal do debatedor' },
      ],
      wrongMessage: 'Uma das objeções não se sustenta diante da banca',
      missingMessage: 'Falta uma objeção',
    },
  ],
  concept: 'A trajetória de Bettisia Gozzadini representa uma exceção institucional rara na Europa medieval.',
}
