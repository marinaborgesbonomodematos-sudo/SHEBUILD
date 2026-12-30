// Ficha: Margaret Hamilton — Prioridade de interrupt. Usa o motor Workbench: 1 lacuna, várias escolhas.
export default {
  archetype: 'workbench',
  objective: 'Encerrar os processos secundários do console para preservar a execução crítica de pouso.',
  briefing: {
    summary: 'O computador de bordo está sobrecarregado durante o pouso. Encerre só o que não é essencial.',
    formulaOrRule:
      'Resposta certa = todos os processos secundários e nenhum processo crítico.',
    steps: [
      'Leia o nome de cada processo.',
      'Clique nos que podem parar sem afetar o pouso.',
      'Clique em "Encerrar processos".',
      'Se errar, leia o aviso e escolha de novo.',
    ],
    example:
      'Em um celular quase sem bateria durante uma ligação importante, você fecha os jogos e mantém a ligação.',
  },
  validateLabel: 'Encerrar processos',
  progressLabel: 'Sobrecarga resolvida',
  maxPerSlot: 3,
  hints: [
    'Em sobrecarga, o sistema precisa manter o que é essencial para pousar e abrir mão do resto.',
    'Leia o nome de cada processo e pergunte: o pouso depende disso agora? Encerre só os que não.',
  ],
  slots: [
    {
      id: 'encerrar',
      label: 'Processos a encerrar',
      answer: ['diagnostico', 'impressora'],
      options: [
        { id: 'diagnostico', label: 'DIAGNOSTICO_CABINE' },
        { id: 'impressora', label: 'LOG_IMPRESSORA_TESTE' },
        // Críticos: precisam continuar ativos
        { id: 'pouso', label: 'EXECUCAO_CRITICA_POUSO' },
        { id: 'guias', label: 'COMPUTADOR_GUIAS' },
        { id: 'telemetria', label: 'TELEMETRIA_VOO' },
      ],
      wrongMessage: 'Processo crítico encerrado: o pouso depende dele',
      missingMessage: 'Ainda há sobrecarga: falta encerrar um processo secundário',
    },
  ],
  concept:
    'Margaret Hamilton defendeu tolerância a falhas e priorização de interrupções em tempo real para manter o pouso seguro sob sobrecarga.',
}
