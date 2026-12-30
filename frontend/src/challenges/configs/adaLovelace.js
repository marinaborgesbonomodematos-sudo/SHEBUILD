// Ficha: Ada Lovelace — Cartão perfurado. Usa o motor Workbench: 4 lacunas em ordem, mesmas opções.
const instructions = [
  { id: 'carregar', label: 'CARREGAR base_n' },
  { id: 'multiplicar', label: 'MULTIPLICAR fator_k' },
  { id: 'acumular', label: 'ACUMULAR soma_parcial' },
  { id: 'gravar', label: 'GRAVAR cilindro_saida' },
]

export default {
  archetype: 'workbench',
  objective: 'Organizar os 4 blocos de instrução do cartão perfurado na sequência correta.',
  briefing: {
    summary: 'A máquina lê o cartão de cima para baixo. Coloque as 4 instruções na ordem em que devem acontecer.',
    formulaOrRule:
      'Uma instrução só pode usar o que as anteriores já deixaram pronto. Cada uma aparece uma vez.',
    steps: [
      'Escolha a posição Instrução 1.',
      'Clique no bloco que deve acontecer primeiro.',
      'Preencha as outras posições.',
      'Clique em "Executar cartão": o que estiver no lugar certo fica travado.',
    ],
    example:
      'Para fazer um suco: pegar a fruta, bater, servir. Servir antes de bater não funciona, porque o suco ainda não existe.',
  },
  validateLabel: 'Executar cartão',
  progressLabel: 'Instruções na sequência',
  hints: [
    'A máquina executa uma instrução por vez: cada bloco só pode usar o que os anteriores já deixaram pronto.',
    'Comece por quem traz o valor de entrada e termine por quem registra a saída.',
  ],
  slots: instructions.map((instruction, i) => ({
    id: `passo-${i + 1}`,
    label: `Instrução ${i + 1}`,
    answer: [instruction.id],
    options: instructions,
    wrongMessage: 'Instrução fora de sequência',
  })),
  concept: 'A visão de Ada Lovelace antecipou a ideia de processamento simbólico e programável.',
}
