// Ficha: Émilie du Châtelet — Tradução com patch (arquétipo Bancada / Associação)
export default {
  archetype: 'workbench',
  objective:
    'Alinhar as glosas e equações de Newton e Leibniz na margem do manuscrito até fechar um argumento sem contradição.',
  validateLabel: 'Validar tradução',
  progressLabel: 'Coerência',
  progressAsPercent: true,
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
      wrongMessage: 'Notação incompatível com o passo anterior',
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
      wrongMessage: 'Notação incompatível com o passo anterior',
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
      wrongMessage: 'Notação incompatível com o passo anterior',
    },
  ],
  concept:
    'Traduzir ciência não é copiar palavras: é compatibilizar conceitos, notações e limites de validade entre tradições diferentes. O trabalho de Émilie mostra como anotação crítica destrava debates que pareciam travados.',
}
