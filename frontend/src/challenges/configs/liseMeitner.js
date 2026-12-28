// Ficha: Lise Meitner — Crédito no diff (arquétipo Bancada / Associação)
export default {
  archetype: 'workbench',
  objective: 'Reconstruir a leitura da fissão nuclear e restaurar a atribuição de autoria omitida no relatório final.',
  validateLabel: 'Aplicar diff',
  progressLabel: 'Pontos do diff corrigidos',
  slots: [
    {
      id: 'resultado',
      label: '[DIVERGENTE] Linha 1 (Resultado experimental)',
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
      label: '[DIVERGENTE] Linha 2 (Modelo teórico)',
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
      label: '[OMITIDO] Linha 3 (Atribuição)',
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
