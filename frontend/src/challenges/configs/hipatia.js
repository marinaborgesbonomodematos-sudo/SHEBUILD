// Ficha: Hipátia — Rota de fuga e resgate (rotação de passarelas, de 90° em 90°)
export default {
  archetype: 'rotation',
  objective: 'Girar as passarelas até alinhar a rota que leva a prova matemática corrigida aos discípulos.',
  briefing: {
    summary: 'A rota tem 3 passarelas fora de posição. Gire cada uma até ela coincidir com o contorno tracejado.',
    formulaOrRule:
      'Cada clique gira 90°, um quarto de volta. Depois de 270°, a peça volta para 0°.',
    steps: [
      'Veja para onde aponta o contorno tracejado de cada passarela.',
      'Clique em "Girar" até a seta cheia ficar em cima do contorno.',
      'Repita nas 3 passarelas.',
      'Clique em "Validar rota".',
    ],
    example:
      'Uma peça que está em 0° e precisa chegar a 270° leva 3 cliques: 90°, 180°, 270°.',
  },
  validateLabel: 'Validar rota',
  hints: [
    'Cada passarela gira em quartos de volta: 4 giros trazem a peça de volta ao começo.',
    'Compare a seta de cada passarela com o contorno tracejado e gire até as duas coincidirem.',
  ],
  pieces: [
    { id: 's1', label: 'S1', target: 90 },
    { id: 's2', label: 'S2', target: 180 },
    { id: 's3', label: 'S3', target: 90 },
  ],
  concept:
    'Hipátia, filósofa, matemática e astrônoma, ficou conhecida por ensinar e resolver problemas complexos para estudiosos da época.',
}
