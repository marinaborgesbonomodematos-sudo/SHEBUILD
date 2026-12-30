# SHEBUILD

Projeto desenvolvido para a competição **Sisters Build – Tech for Women**.
Tema: *Plataforma de incentivo à entrada de mulheres em STEM*.

> **Status:** mapa, biografias, 12 atividades e Acervo prontos no frontend.

## O problema e a proposta
A falta de representatividade, incentivo e reconhecimento das próprias capacidades ainda são barreiras que dificultam a aproximação de muitas mulheres das áreas STEM.

Inspirada nos princípios de level design, exploração e percepção espacial, a plataforma conduzirá a usuária por diferentes ambientes, nos quais encontrará mulheres que marcaram a história da ciência e da tecnologia, além de pequenos desafios e puzzles relacionados às suas contribuições.

A intenção é que, ao longo dessa jornada, a usuária não apenas conheça histórias inspiradoras, mas também tenha contato com conceitos e desafios das áreas STEM, desenvolvendo a percepção de suas próprias capacidades e reconhecendo que também pode ocupar esses espaços.

## Funcionalidades

- Mapa isométrico com 12 personagens em 5 eras, filtro por área STEM e biografias
- 12 atividades interativas, cada uma com guia passo a passo, exemplo resolvido e dicas em 2 níveis
- Acervo com 12 cartões: cada desafio concluído desbloqueia 1
- Progresso salvo no navegador (localStorage)
- Atividades jogáveis por clique ou teclado
- Página do pitch em vídeo (`/pitch`)

## Stack

- **Frontend:** React + JavaScript + CSS, com Vite e React Router
- **Cenas isométricas:** SVG
- **Testes:** `node:test` e um navegador Chromium controlado pelo protocolo de depuração
- **Publicação:** site estático servido por Nginx em uma VPS Linux

## Estrutura

```text
frontend/   aplicação React (Vite)
  src/challenges/archetypes/   motores das atividades
  src/challenges/configs/      dados, dicas e guia de cada atividade
  tests/                       testes automatizados
deploy/     configuração do Nginx e passo a passo de publicação
scripts/    diagnóstico da VPS (somente leitura)
GDD.md      Game Design Document
```

## Como executar localmente

Pré-requisito: [Node.js](https://nodejs.org/) 20.19 ou superior.

```bash
cd frontend
npm install     # instala as dependências (só na primeira vez)
npm run dev     # inicia o servidor de desenvolvimento
```

Abra <http://localhost:5173> no navegador.

Outros comandos (dentro de `frontend/`):

| Comando | O que faz |
|---|---|
| `npm run build` | gera a versão de produção em `dist/` |
| `npm run preview` | serve localmente a versão gerada pelo build |
| `npm run lint` | verifica o código com o oxlint |
| `npm test` | testa as regras e os dados das 12 atividades |
| `npm run test:e2e` | gera o build e joga as 12 atividades em um navegador sem janela |

O `test:e2e` usa o Microsoft Edge no Windows. Para outro navegador Chromium, informe o caminho em `BROWSER_PATH`.

## Vídeo do pitch

Em [frontend/src/data/pitch.js](frontend/src/data/pitch.js), cole o link do YouTube, ou use `/pitch.mp4` com o arquivo em `frontend/public/`. A variável `VITE_PITCH_VIDEO_URL`, em `frontend/.env.local`, tem prioridade. Depois de mudar, gere o build de novo.

## Publicação

Veja [deploy/README.md](deploy/README.md).
