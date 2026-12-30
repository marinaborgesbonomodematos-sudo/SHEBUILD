// Ficha: Lise Meitner — Crédito no diff (arquétipo Bancada / Associação)
export default {
  archetype: 'workbench',
  objective: 'Reconstruir a leitura da fissão nuclear e restaurar a atribuição de autoria omitida no relatório final.',
  briefing: {
    summary: 'O relatório publicado não bate com o caderno de medições. Corrija as 3 linhas marcadas.',
    formulaOrRule:
      'DIVERGENTE = a informação está errada. OMITIDO = a informação foi apagada. Cada linha aceita 1 evidência.',
    steps: [
      'Escolha uma linha marcada.',
      'Clique na evidência que a corrige.',
      'Clique em "Aplicar diff".',
      'Refaça só as linhas com aviso: os acertos ficam guardados.',
    ],
    example:
      'Se o caderno diz "3 amostras" e o relatório diz "5 amostras", a linha é DIVERGENTE. Se o relatório nem cita as amostras, é OMITIDO.',
  },
  validateLabel: 'Aplicar diff',
  progressLabel: 'Pontos do diff corrigidos',
  hints: [
    'Separe o que é leitura errada do experimento do que é apagamento deliberado de quem participou.',
    'Feche as linhas 1 e 2 pelo resultado/modelo da fissão e só então ajuste a linha 3 para restaurar a autoria.',
  ],
  slots: [
    {
      id: 'resultado',
      tag: 'DIVERGENTE',
      label: 'Linha 1 (Resultado experimental)',
      answer: ['bario'],
      options: [
        { id: 'bario', label: 'Bário detectado no resíduo' },
        { id: 'helio', label: 'Hélio residual' },
        { id: 'ouro', label: 'Transmutação em ouro' },
      ],
      wrongMessage: 'A medição não explica a massa ausente',
    },
    {
      id: 'modelo',
      tag: 'DIVERGENTE',
      label: 'Linha 2 (Modelo teórico)',
      answer: ['divisao'],
      options: [
        { id: 'divisao', label: 'Divisão do núcleo com liberação de energia' },
        { id: 'fusao', label: 'Fusão de dois prótons' },
        { id: 'calibracao', label: 'Erro de calibração térmica' },
      ],
      wrongMessage: 'A medição não explica a massa ausente',
    },
    {
      id: 'atribuicao',
      tag: 'OMITIDO',
      label: 'Linha 3 (Atribuição)',
      answer: ['coautoria'],
      options: [
        { id: 'coautoria', label: 'Coautoria / contribuição decisiva de Lise Meitner' },
        { id: 'rodape', label: 'Nota de rodapé irrelevante' },
        { id: 'ortografia', label: 'Apenas revisão ortográfica' },
      ],
      wrongMessage: 'Registro de autoria incompleto',
    },
  ],
  concept:
    'Em ciência, um resultado só é completo quando o modelo explica os dados e a autoria reflete quem fez o trabalho. O caso de Lise Meitner escancara que falhas de crédito são um problema de governança científica, não só de etiqueta.',
}
