import './ChallengeGuide.css'

// Guia do desafio: regra em linguagem simples, passo a passo e exemplo resolvido.
// O mesmo conteúdo aparece na tela de entrada e na janela "Como resolver / Guia".
function ChallengeGuide({ briefing }) {
  return (
    <div className="guide">
      <p>{briefing.summary}</p>
      <h3>A regra</h3>
      <p className="guide-rule">{briefing.formulaOrRule}</p>
      <h3>Passo a passo</h3>
      <ol>
        {briefing.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <h3>Exemplo resolvido</h3>
      <p>{briefing.example}</p>
    </div>
  )
}

export default ChallengeGuide
