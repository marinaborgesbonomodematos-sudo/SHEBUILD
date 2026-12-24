# SHEBUILD

Projeto desenvolvido para a competição **Sisters Build – Tech for Women**.
Tema: *Plataforma de incentivo à entrada de mulheres em STEM*.

> **Status:** Frontend em construção; API, banco e deploy ainda planejados.

## O problema e a proposta
A falta de representatividade, incentivo e reconhecimento das próprias capacidades ainda são barreiras que dificultam a aproximação de muitas mulheres das áreas STEM.

Inspirada nos princípios de level design, exploração e percepção espacial, a plataforma conduzirá a usuária por diferentes ambientes, nos quais encontrará mulheres que marcaram a história da ciência e da tecnologia, além de pequenos desafios e puzzles relacionados às suas contribuições.

A intenção é que, ao longo dessa jornada, a usuária não apenas conheça histórias inspiradoras, mas também tenha contato com conceitos e desafios das áreas STEM, desenvolvendo a percepção de suas próprias capacidades e reconhecendo que também pode ocupar esses espaços.

## Funcionalidades (MVP)
- [x] Base inicial do frontend em React + Vite
- [ ] Trilhas e Conteúdos iniciais
- [ ] API REST e persistência 

## Stack

- **Frontend:** React + JavaScript + CSS, com Vite
- **Backend (planejado):** Node.js + Express (API REST)
- **Banco de dados (planejado):** MySQL
- **Infraestrutura (planejada):** VPS Ubuntu, Nginx, Docker

## Estrutura

```text
frontend/   aplicação React (Vite)
backend/    API Node + Express (a ser criada)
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
