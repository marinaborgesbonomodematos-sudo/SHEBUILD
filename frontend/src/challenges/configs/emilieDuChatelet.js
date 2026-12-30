// Ficha: Émilie du Châtelet — Tradução com patch (arquétipo Bancada / Associação)
export default {
  archetype: 'workbench',
  objective:
    'Alinhar as glosas e equações de Newton e Leibniz na margem do manuscrito até fechar um argumento sem contradição.',
  briefing: {
    summary: 'O manuscrito tem 3 lacunas. Cada uma aceita só um patch, que é uma anotação que completa o trecho.',
    formulaOrRule:
      'Coerência = lacunas certas ÷ 3. Com as 3 certas, ela chega a 100%.',
    steps: [
      'Escolha uma lacuna.',
      'Clique no patch que combina com o assunto dela.',
      'Clique em "Validar tradução".',
      'Troque só o que for apontado: os acertos ficam guardados.',
    ],
    example:
      'Com 2 lacunas certas e 1 errada, a coerência fica em 67%, e só a lacuna errada volta a ficar vazia.',
  },
  validateLabel: 'Validar tradução',
  progressLabel: 'Coerência',
  progressAsPercent: true,
  hints: [
    'A margem precisa costurar a tradução com o argumento matemático sem deixar salto lógico.',
    'Preencha a Lacuna 1 primeiro e confira se o patch da Lacuna 2 conversa com a mesma notação.',
  ],
  slots: [
    {
      id: 'movimento',
      label: 'Lacuna 1 (Definição de movimento)',
      answer: ['patch-b'],
      options: [
        { id: 'patch-b', label: 'Patch B — Conservação / energia cinética (diálogo com Leibniz)' },
        { id: 'atrito', label: 'Atrito nulo absoluto' },
        { id: 'massa-clima', label: 'Massa variável por clima' },
      ],
      wrongMessage: 'Inconsistência em Lacuna 1 (Definição de movimento): revise a compatibilidade com o trecho anterior.',
    },
    {
      id: 'calculo',
      label: 'Lacuna 2 (Ponte com o cálculo)',
      answer: ['patch-a'],
      options: [
        { id: 'patch-a', label: 'Patch A — Nota de tradução sobre fluxões/limites' },
        { id: 'postulado', label: 'Postulado sem prova' },
        { id: 'mares', label: 'Tabela de marés fixas' },
      ],
      wrongMessage: 'Inconsistência em Lacuna 2 (Ponte com o cálculo): revise a compatibilidade com o trecho anterior.',
    },
    {
      id: 'fechamento',
      label: 'Lacuna 3 (Fechamento crítico)',
      answer: ['patch-c'],
      options: [
        { id: 'patch-c', label: 'Patch C — Comentário marginal reconciliando grandezas' },
        { id: 'citacao', label: 'Citação sem referência' },
        { id: 'resumo', label: 'Resumo moral' },
      ],
      wrongMessage: 'Inconsistência em Lacuna 3 (Fechamento crítico): revise a compatibilidade com o trecho anterior.',
    },
  ],
  concept:
    'Traduzir ciência não é copiar palavras: é compatibilizar conceitos, notações e limites de validade entre tradições diferentes. O trabalho de Émilie mostra como anotação crítica destrava debates que pareciam travados.',
}
