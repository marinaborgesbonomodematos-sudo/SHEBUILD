# GAME DESIGN DOCUMENT (GDD)
## Projeto SHEBUILD — Sisters Build: Tech for Women

**Versão:** 3.1  
**Data:** Dezembro de 2026  
**Categoria:** Plataforma web interativa / Experiência educativa gamificada  
**Tema:** Incentivo à participação feminina nas áreas STEM  
**Desenvolvimento:** Individual  


# 1. VISÃO GERAL DO PROJETO

## 1.1. Conceito

O **SHEBUILD** é uma plataforma web interativa que incentiva a aproximação de meninas e mulheres com as áreas **STEM** (*Science, Technology, Engineering and Mathematics*), combinando exploração cronológica, narrativa histórica e desafios práticos.

A experiência organiza **24 referências históricas femininas** em dois formatos complementares:
1. **12 Experiências Interativas (Mapa Principal):** jornadas jogáveis associadas a momentos-chave da história da ciência e da tecnologia, nas quais o usuário experimenta mecânicas inspiradas na área de atuação de cada personagem.
2. **12 Cartões Colecionáveis (Acervo / SGBD Histórico):** registros biográficos e documentais desbloqueáveis armazenados em um repositório visual na interface (ícone de SGBD / baú de registros), preservando a amplitude histórica sem comprometer o escopo técnico de implementação.

## 1.2. Objetivo principal

Incentivar o interesse, a curiosidade e o sentimento de pertencimento de mulheres nas áreas STEM por meio do contato ativo com referências históricas e da experimentação lúdica de conceitos científicos e tecnológicos.

## 1.3. Objetivos específicos

- Apresentar **24 trajetórias femininas** relevantes para o desenvolvimento científico e tecnológico mundial e brasileiro.
- Oferecer **12 atividades interativas** com mecânicas variadas e acessíveis, cobrindo Ciência, Tecnologia, Engenharia e Matemática.
- Disponibilizar **12 cartões colecionáveis** em um sistema de acervo (Acervo / SGBD Histórico) desbloqueados conforme a exploração da plataforma.
- Contextualizar historicamente cada personagem com rigor e responsabilidade documental.
- Entregar uma aplicação web responsiva, modular e implantada em produção.

## 1.4. Público-alvo

Meninas e mulheres interessadas em conhecer ou ingressar nas áreas STEM — incluindo iniciantes sem conhecimento prévio aprofundado em programação, engenharia ou ciências exatas — além de educadores e projetos de divulgação científica.


# 2. DIREÇÃO CRIATIVA E REFERÊNCIAS

## 2.1. Referência principal

A principal referência estética e espacial é o jogo **Monument Valley**, especialmente em:

- Arquitetura estilizada, geométrica e visualmente marcante.
- Exploração livre de espaços organizados como monumentos interconectados.
- Uso expressivo de perspectiva, luz, sombra e cor para diferenciar períodos históricos.
- Desafios baseados em observação, lógica e manipulação direta de elementos.

O projeto não reproduz cenários ou personagens da obra de referência, mas adapta seus princípios de composição visual e clareza espacial para a web.

## 2.2. Direção visual

A identidade visual equilibra referências históricas autênticas com uma interface contemporânea e limpa.

Princípios visuais:
- **Diferenciação por época:** cada período histórico possui paleta de cores, texturas e elementos arquitetônicos próprios.
- **Legibilidade e foco:** interfaces de apoio minimalistas para que o texto histórico e as regras dos desafios sejam compreendidos rapidamente.
- **Identidade de arquivo/sistema:** metáforas visuais de registros, esquemas técnicos e banco de dados histórico (SGBD) conectando o passado científico à computação contemporânea.

## 2.3. Abordagem híbrida (2D e 3D)

A plataforma adota uma arquitetura visual híbrida para equilibrar impacto estético e viabilidade técnica:

- **3D / Isométrico estilizado (Three.js ou cena isométrica interativa):** aplicado ao mapa de exploração e às experiências em que perspectiva ou profundidade agregam à compreensão (como a rota de Hipátia).
- **2D / Interface Interativa (React + CSS/SVG/Canvas):** aplicado às bancadas, tabuleiros, diagramas, consoles, cartões perfurados e ao sistema de Acervo/SGBD, garantindo precisão de clique, acessibilidade e leveza no navegador.


# 3. ESTRUTURA GERAL DA EXPERIÊNCIA

## 3.1. Landing Page

Porta de entrada da aplicação, responsável por comunicar a proposta em poucos segundos:

- Identidade visual do **SHEBUILD** e contexto da competição *Sisters Build – Tech for Women*.
- Ilustração/cena arquitetônica introduzindo a travessia pelas eras STEM.
- Resumo visual em 3 passos (*Explore o Mapa → Conheça a História → Resolva o Desafio e Desbloqueie Registros*).
- Botão principal de chamada para ação (**"Explorar o Mapa"**).

## 3.2. Mapa de Exploração (12 Personagens Jogáveis)

O mapa é o núcleo de navegação da experiência. Nele estão distribuídos **12 monumentos/totens interativos**, organizados cronologicamente da Antiguidade ao século XXI, mas com **navegação totalmente livre** (sem bloqueio linear obrigatório).

Cada marcador exibe:
- Nome da personagem e período histórico.
- Ícone da área STEM correspondente.
- Indicador de estado: *Não visitado*, *Biografia lida* ou *Desafio concluído*.

## 3.3. Acervo Histórico / SGBD Colecionável (12 Cartões)

A partir da barra superior do mapa (HUD), o usuário acessa a qualquer momento o ícone do **Acervo / SGBD Histórico** (representado visualmente por um ícone estilizado de banco de dados / baú de registros).

- **Composição:** abriga **12 cartões colecionáveis** dedicados a outras pioneiras fundamentais das áreas STEM.
- **Mecânica de desbloqueio:** cada desafio concluído no mapa principal desbloqueia automaticamente 1 cartão (12 desafios → 12 cartões).
- **Visualização do Cartão:** cada cartão apresenta retrato estilizado, período, área de atuação, resumo histórico contextualizado, principal contribuição e tag de fonte histórica (*Registro Documentado* ou *Tradição Histórica*).

## 3.4. Fluxo de Acesso às Personagens Jogáveis

Ao clicar em um dos 12 totens do mapa:
1. **Apresentação Biográfica:** exibe nome, época, área de atuação, contexto histórico, principais contribuições e observações sobre fontes.
2. **Atividade Interativa:** o usuário inicia o minigame correspondente à área da personagem.
3. **Conclusão e Recompensa:** ao finalizar, recebe a síntese do conceito STEM praticado e a notificação de novo registro desbloqueado no **Acervo / SGBD**.


# 4. PERSONAGENS JOGÁVEIS E ATIVIDADES (12 EXPERIÊNCIAS)

As 12 experiências abaixo foram selecionadas para garantir diversidade mecânica, cobertura equilibrada entre Ciência, Tecnologia, Engenharia e Matemática, e viabilidade de implementação.

## 4.1. Merit-Ptah — ~2700 a.C.
- **Área:** Medicina e cuidados terapêuticos.
- **Contexto histórico:** Associada ao Egito Antigo como uma das primeiras mulheres médicas conhecidas em relatos históricos. Sua identificação histórica é debatida e será contextualizada na biografia.
- **Direção visual:** Linho cru, lápis-lazúli, papiro, amuletos *udjat* e recipientes de alabastro.
- **Atividade — Inventário sob pressão:** Preparar três fórmulas minerais e vegetais sobre um papiro na bancada de experimentação, respeitando a proporção e o tempo de preparo antes da chegada do mensageiro da corte.
- **Formato:** 2D — combinação e sequenciamento com temporizador leve (fase introdutória).

## 4.2. Agnodice — Antiguidade Grega
- **Área:** Medicina, obstetrícia e anatomia.
- **Contexto histórico:** Segundo tradição relatada por Higino, disfarçou-se com roupas masculinas para estudar anatomia e atender pacientes em Atenas, sendo defendida por mulheres diante do tribunal quando acusada por colegas.
- **Direção visual:** Arquitetura grega, túnica dupla, pátio de estudos, tribunal a céu aberto e escalpelo oculto.
- **Atividade — Troca de camada:**
  - *Etapa 1:* Atravessar o pátio em grid 2D por turnos sem cruzar o campo de visão dos guardas e sem pisar nos próprios rastros recentes (inspirado na restrição espacial do jogo da cobrinha).
  - *Etapa 2:* Montar a defesa no tribunal selecionando os depoimentos corretos das pacientes em balões de diálogo.
- **Formato:** 2D — movimentação tática em grid + escolha narrativa.

## 4.3. Hipátia de Alexandria — c. 370–415 d.C.
- **Área:** Matemática, filosofia e astronomia.
- **Contexto histórico:** Filósofa e professora no Museu de Alexandria, reconhecida por seu trabalho em matemática e astronomia em meio às tensões políticas e religiosas da cidade. A associação com o astrolábio será tratada com cautela histórica.
- **Direção visual:** Museu de Alexandria, observatório, pergaminhos, instrumentos astronômicos e contraste entre luz solar e incêndio político.
- **Atividade — Rota de fuga e resgate:**
  - *Etapa 1:* Girar passarelas e espelhos em um cenário isométrico (estilo *Monument Valley*) para levar uma prova matemática corrigida aos discípulos desviando de patrulhas estáticas.
  - *Etapa 2:* Selecionar 3 itens essenciais (entre 6 pergaminhos e instrumentos) para salvar antes que o fogo atinja a ala do acervo.
- **Formato:** 3D / Isométrico — manipulação espacial e tomada de decisão.

## 4.4. Bettisia Gozzadini — 1209–1261
- **Área:** Direito e docência universitária.
- **Contexto histórico:** Jurista associada à Universidade de Bolonha (Itália), lembrada pela docência em um período de forte restrição ao acesso feminino nas universidades europeias.
- **Direção visual:** Toga acadêmica carmesim, cátedra de madeira escura, pergaminhos jurídicos e arcadas de Bolonha.
- **Atividade — Ocupar o púlpito:** Durante uma sabatina acadêmica, acompanhar os argumentos apresentados em balões de fala, acionar o botão de interrupção no momento oportuno e escolher a objeção jurídica válida dentro de uma janela curta de tempo (3 a 4 segundos).
- **Formato:** 2D — reação e escolha argumentativa cronometrada.

## 4.5. Émilie du Châtelet — 1706–1749
- **Área:** Física, matemática e filosofia.
- **Contexto histórico:** Intelectual francesa do Iluminismo que traduziu e comentou os *Principia* de Newton e dialogou com conceitos de Leibniz sobre energia e movimento.
- **Direção visual:** Seda iluminista, prismas de refração, manuscritos anotados nas margens e tinta dourada.
- **Atividade — Tradução com patch:** Associar e encaixar anotações marginais de Newton e Leibniz em um manuscrito bilíngue até eliminar contradições e fechar a formulação física.
- **Formato:** 2D — associação lógica e correspondência de blocos.

## 4.6. Laura Bassi — 1711–1778
- **Área:** Física experimental e docência universitária.
- **Contexto histórico:** Segunda mulher na Europa a obter grau universitário e primeira a conquistar uma cátedra de física na Universidade de Bolonha.
- **Direção visual:** Gabinete científico iluminista, pêndulos, contrapesos de latão e medalhas acadêmicas.
- **Atividade — Demonstração ao vivo:** Ajustar comprimento de fio, massa e ponto de equilíbrio de um sistema de pêndulos diante da banca avaliadora até estabilizar a oscilação dentro da faixa esperada.
- **Formato:** 2D — calibração contínua de parâmetros físicos.

## 4.7. Ada Lovelace — 1815–1852
- **Área:** Ciência da Computação (proto-programação).
- **Contexto histórico:** Trabalhou nas notas sobre a Máquina Analítica de Charles Babbage, formulando um algoritmo pensado para processamento simbólico além de cálculos numéricos isolados.
- **Direção visual:** Cartões perfurados vitorianos, engrenagens de latão e notas técnicas extensas.
- **Atividade — Cartão perfurado:** Organizar blocos de instrução (`LER`, `SOMAR`, `REPETIR`, `IMPRIMIR`) em um cartão perfurado sem gerar *overflow* de laço e alternar a chave de saída entre *Números* e *Notas Musicais*.
- **Formato:** 2D — lógica de sequenciamento e laços visuais.

## 4.8. Marie Curie — 1867–1934
- **Área:** Física e Química.
- **Contexto histórico:** Pioneira nos estudos da radioatividade, descobriu o polônio e o rádio, recebeu dois Prêmios Nobel e impulsionou unidades móveis de radiografia durante a Primeira Guerra Mundial.
- **Direção visual:** Laboratório histórico, chapas radiográficas, brilho azul-esverdeado discreto e instrumentos de medição.
- **Atividade — Isolamento radioativo:** Gerenciar etapas de purificação de minério ao longo de turnos, equilibrando rendimento da amostra e um medidor de exposição que exige pausas e blindagem.
- **Formato:** 2D — gerenciamento de variáveis e tomada de decisão.

## 4.9. Lise Meitner — 1878–1968
- **Área:** Física nuclear.
- **Contexto histórico:** Participou decisivamente da pesquisa e da explicação teórica da fissão nuclear ao lado de Otto Hahn, tendo sua contribuição omitida na premiação oficial do Nobel.
- **Direção visual:** Diagramas de núcleos atômicos, registros de medição em laboratório e interface estilo comparação de versões (*diff*).
- **Atividade — Crédito no diff:** Reconstruir o esquema da divisão do núcleo atômico a partir das medições conjuntas e restaurar os trechos de autoria omitidos no relatório oficial comparado lado a lado.
- **Formato:** 2D — reconstrução visual e auditoria documental (*diff*).

## 4.10. Katherine Johnson — 1918–2020
- **Área:** Matemática aplicada e mecânica orbital.
- **Contexto histórico:** Matemática da NASA responsável por cálculos críticos de trajetória orbital para voos espaciais tripulados, superando barreiras de segregação racial e de gênero.
- **Direção visual:** Régua de cálculo, quadros-negros com equações cônicas, curvas orbitais e telemetria espacial.
- **Atividade — Janela orbital:** Ajustar ângulo de reentrada, impulso e ponto de amaragem sobre uma trajetória orbital curva até atingir a zona segura dentro da margem mínima de erro.
- **Formato:** 2D — ajuste geométrico e cálculo interativo de trajetória.

## 4.11. Margaret Hamilton — 1936–
- **Área:** Engenharia de software aeroespacial.
- **Contexto histórico:** Liderou a equipe de desenvolvimento do software de voo do programa Apollo no MIT/NASA, introduzindo arquitetura tolerante a falhas e priorização dinâmica de processos.
- **Direção visual:** Pilhas de listagens impressas, console de telemetria Apollo e indicadores de prioridade de sistema.
- **Atividade — Prioridade de interrupt:** Quando alarmes de sobrecarga disparam durante a descida lunar, identificar e encerrar processos secundários no console em tempo real para preservar a execução crítica de pouso.
- **Formato:** 2D — triagem e gerenciamento de processos sob pressão.

## 4.12. Sônia Guimarães & Sylvia dos Anjos — Séculos XX–XXI
- **Área:** Física (Espectroscopia / Semicondutores) e Geociências (Geologia do Petróleo).
- **Contexto histórico:** Referências brasileiras contemporâneas: Sônia Guimarães, primeira mulher negra doutora em Física no Brasil e professora do ITA; Sylvia dos Anjos, geóloga pioneira na Petrobras com atuação estratégica na exploração em águas profundas e pré-sal.
- **Direção visual:** Dupla identidade — bancada óptica/espectral e quebra de barreiras institucionais (Sônia) conectadas a perfis estratigráficos e ondas sísmicas (Sylvia).
- **Atividade — Dupla de travessia:**
  - *Etapa 1 (Sônia):* Sintonizar frequências espectrais para atravessar barreiras ópticas e validar a amostra semicondutora.
  - *Etapa 2 (Sylvia):* Interpretar sinais sísmicos para mapear camadas geológicas profundas e localizar o reservatório do pré-sal.
- **Formato:** 2D — experiência em duas etapas conectadas.


# 5. ACERVO COLECIONÁVEL / SGBD HISTÓRICO (12 CARTÕES)

As 12 personagens abaixo compõem o **Acervo / SGBD Histórico**, acessível pelo ícone de banco de dados na barra superior da aplicação. Cada entrada funciona como um registro estruturado colecionável com biografia contextualizada, área STEM, período e impacto histórico:

| # | Personagem | Período | Área STEM | Síntese do Registro no SGBD |
| :--- | :--- | :--- | :--- | :--- |
| **01** | **Hildegarda de Bingen** | 1098–1179 | Medicina Monástica e Botânica | Sistematizou saberes médicos, botânicos e naturais em tratados ilustrados na Alemanha medieval. |
| **02** | **Novella d'Andrea** | Século XIV | Direito Canônico e Docência | Substituiu o pai na cátedra da Universidade de Bolonha, tornando-se símbolo do ensino jurídico feminino. |
| **03** | **Margaret Cavendish** | 1623–1673 | Filosofia Natural | Publicou obras de filosofia natural em nome próprio na Inglaterra barroca, desafiando a exclusão acadêmica. |
| **04** | **Maria Gaetana Agnesi** | 1718–1799 | Matemática e Filosofia | Autora de tratados fundamentais de cálculo e nomeada catedrática na Universidade de Bolonha. |
| **05** | **Sophie Germain** | 1776–1831 | Matemática (Teoria dos Números) | Correspondeu-se sob pseudônimo masculino para contribuir com a teoria dos números e elasticidade. |
| **06** | **Elizabeth Garrett Anderson** | 1836–1917 | Medicina e Cirurgia | Primeira mulher a obter qualificação formal para atuar como médica e cirurgiã na Grã-Bretanha; impulsionou estruturas de saúde lideradas por mulheres. |
| **07** | **Rita Lobato Velho Lopes** | 1866–1954 | Medicina | Primeira mulher a concluir o curso de Medicina no Brasil (1887), após a Reforma Leôncio de Carvalho. |
| **08** | **Bertha Lutz** | 1894–1976 | Zoologia e Ativismo Científico | Pesquisadora do Museu Nacional (RJ) e articuladora decisiva pelos direitos políticos e educacionais no Brasil. |
| **09** | **Grace Hopper** | 1906–1992 | Engenharia de Software / Compiladores | Pioneira dos compiladores e das linguagens de programação legíveis, base para o COBOL. |
| **10** | **Rosalind Franklin** | 1920–1958 | Biofísica e Cristalografia | Produziu a *Foto 51* por difração de raios X, chave para elucidar a estrutura helicoidal do DNA. |
| **11** | **Radia Perlman** | 1951– | Redes de Computadores | Criadora do *Spanning Tree Protocol* (STP), essencial para evitar loops e estabilizar redes Ethernet. |
| **12** | **Fei-Fei Li** | 1976– | Inteligência Artificial / Visão Computacional | Idealizadora do *ImageNet*, impulsionando o avanço moderno da visão computacional e IA. |


# 6. PROGRESSÃO, NAVEGAÇÃO E ESTADO DO USUÁRIO

## 6.1. Exploração livre

- Organização cronológica visual no mapa (5 eras), sem bloqueio sequencial obrigatório.
- O usuário pode selecionar qualquer uma das 12 personagens jogáveis na ordem que desejar, reler biografias e repetir desafios.

## 6.2. Ciclo de recompensa (Mapa → Acervo SGBD)

- O progresso do usuário registra:
  - Personagens jogáveis visitadas (`0/12`).
  - Desafios concluídos (`0/12`).
  - Cartões desbloqueados no Acervo / SGBD (`0/12` no início até `12/12` ao completar a jornada).
- O estado pode ser persistido localmente (`localStorage`) para uso imediato no navegador e sincronizado com a API REST / MySQL quando o back-end estiver ativo.


# 7. ARQUITETURA TÉCNICA

## 7.1. Front-end
- **Tecnologias:** React, JavaScript, HTML5, CSS3, Three.js (aplicado seletivamente ao mapa isométrico/3D e à cena espacial de Hipátia).
- **Motor modular de desafios:** os 12 minigames são agrupados em **4 arquétipos de componentes reutilizáveis** para evitar duplicação de código:
  1. *Bancada / Associação* (Merit-Ptah, Émilie du Châtelet, Lise Meitner).
  2. *Simulação / Calibração* (Laura Bassi, Marie Curie, Katherine Johnson, Sônia & Sylvia).
  3. *Lógica / Console* (Ada Lovelace, Margaret Hamilton).
  4. *Espacial / Narrativo* (Agnodice, Hipátia, Bettisia Gozzadini).

## 7.2. Back-end e Banco de Dados
- **API:** Node.js + Express (API REST).
- **Banco de Dados:** MySQL (armazenando o catálogo das 24 personagens, metadados dos 12 cartões colecionáveis e registros de progresso).
- **Infraestrutura:** VPS Ubuntu, Nginx (proxy reverso) e Docker.

## 7.3. Organização de pastas prevista

```text
src/
├── components/
│   ├── Header/              # Barra superior + botão/badge do Acervo SGBD
│   ├── CharacterCard/       # Cartão visual padronizado
│   ├── BiographyDrawer/     # Apresentação histórica antes do desafio
│   ├── CollectibleVault/    # Modal/tela do Acervo SGBD (12 cartões)
│   └── ChallengeShell/      # Moldura padrão (objetivo, dica ?, reiniciar)
├── pages/
│   ├── Landing/
│   ├── Map/
│   └── Challenge/
├── challenges/
│   ├── archetypes/          # Motores reutilizáveis (Bancada, Calibração, Console, Grid)
│   └── configs/             # Configurações específicas das 12 personagens
├── data/
│   ├── playableCharacters.js    # As 12 personagens jogáveis
│   └── collectibleCards.js      # Os 12 cartões do Acervo SGBD
├── services/
│   └── api.js
└── styles/
```


# 8. CONTEÚDO HISTÓRICO E RESPONSABILIDADE

- Todas as biografias (das 12 jogáveis e dos 12 cartões do SGBD) devem distinguir claramente **fatos documentados** de **tradições históricas ou atribuições debatidas** (ex.: Merit-Ptah, Agnodice, Novella d'Andrea e o astrolábio de Hipátia).
- Contextos sensíveis (como exposição à radiação em Marie Curie, omissão de autoria em Lise Meitner e Rosalind Franklin, e segregação enfrentada por Katherine Johnson e Sônia Guimarães) devem ser apresentados com respeito educativo e precisão histórica.


# 9. CONTROLE DE ESCOPO E ENTREGAS

O acompanhamento do desenvolvimento separa claramente conteúdo de código jogável:

1. **Base de dados e catálogo:** 12 personagens jogáveis + 12 cartões colecionáveis estruturados em `data/`.
2. **Navegação e Acervo SGBD:** Landing Page, Mapa cronológico livre e interface do baú/SGBD funcional.
3. **Implementação dos 4 arquétipos de desafio:** cobrindo as 12 atividades interativas.
4. **Polimento e deploy:** testes de responsividade, integração com API/MySQL e publicação na VPS.


# 10. ESPECIFICAÇÃO DE GAME DESIGN E INTERFACE (MÓDULOS DETALHADOS)

## 10.1. Padrões de Jogabilidade e Condições de Vitória

- **Feedback não punitivo:** falhas (ex.: dose errada, sobrecarga de radiação ou erro na sabatina) exibem uma explicação curta do motivo científico/histórico e permitem reiniciar imediatamente sem bloquear o progresso.
- **Condição de conclusão:** cada desafio possui um objetivo único e mensurável; ao concluir, marca o totem no mapa e libera o próximo cartão no **Acervo / SGBD**.
- **Acessibilidade de ritmo:** desafios com tempo (Merit-Ptah, Bettisia, Margaret Hamilton) oferecem opção de *"Modo Leitura / Tempo Estendido"* no menu de ajuda para inclusão de diferentes perfis de jogadoras.

## 10.2. Interface e Experiência Visual

### 1. Composição da Landing Page
- **Hero principal:** Título **SHEBUILD**, subtítulo sobre a jornada feminina em STEM, cena arquitetônica isométrica inspirada em *Monument Valley* e botão primário **"Explorar o Mapa"**.
  - A cena é uma torre/escadaria isométrica em SVG leve, dividida em 5 patamares sobrepostos; cada patamar usa a cor de destaque (`--era-accent`) de uma das 5 eras.
- **Guia visual em 3 etapas:** *1. Explore o Mapa → 2. Conheça a História → 3. Resolva o Desafio e Desbloqueie Registros*.
- **Faixa interativa "Explore as 5 Eras":** 5 cards horizontais (lado a lado no desktop), um por era. Ao passar o mouse sobre um card, o fundo da seção assume suavemente (`transition: background-color 0.4s ease`) a cor de fundo (`--era-bg`) daquela era.
- **Rodapé institucional:** Créditos da competição *Sisters Build – Tech for Women* e acesso rápido ao mapa.

### 1.1. Tipografia
Uma única família por função, mantida em toda a aplicação (sem trocar fonte por era):
- **Títulos:** Cinzel.
- **Texto corrido:** Plus Jakarta Sans.
- **Datas, coordenadas e contadores (Acervo/SGBD):** JetBrains Mono.

### 1.2. Elementos visuais das eras na Landing
| Período | Elemento geométrico (SVG/CSS) | Textura / Atmosfera | Sensação |
| :--- | :--- | :--- | :--- |
| **Antiguidade** | Escadaria em degraus + arco solar + linhas de astrolábio | Gradiente quente terracota com linhas finas douradas (papiro) | Monumental, solar e arquitetônico |
| **Idade Média** | Arcos ogivais (estilo Bolonha) + moldura de iluminura | Fundo vinho-escuro com bordas duplas em pergaminho | Solene, acadêmico e manuscrito |
| **Iluminismo** | Prisma triangular refratando um feixe de luz + pêndulo | Azul-prússia profundo com linhas de diagrama geométrico | Preciso, óptico e racional |
| **Séc. XIX – Início XX** | Grade de cartão perfurado + anéis concêntricos atômicos | Verde-ardósia escuro com brilho fosforescente sutil | Experimental, mecânico e radioativo |
| **Séc. XX – Hoje** | Órbita elíptica + ondas sísmicas em camadas horizontais | Azul-profundo de telemetria com grid técnico fino | Aeroespacial, analítico e contemporâneo |

Os valores de cor (tokens CSS) de cada era serão implementados em `frontend/src/styles/eras.css`.

### 2. Apresentação Visual do Mapa de Exploração
- **Técnica:** cena isométrica em SVG (mesma técnica da torre da landing). Three.js fica reservado para experiências específicas, como a de Hipátia.
- **Arquitetura contínua em 5 alas cronológicas:** Antiguidade, Idade Média, Iluminismo/Idade Moderna, Século XIX–Início do XX e Contemporâneo, dispostas como uma **escadaria em zigue-zague subindo** (patamares deslocados em X e Y), ligadas por pontes/linhas conectivas.
- **Barra de salto rápido por era:** no topo do mapa, leva diretamente à ala escolhida.
- **12 Totens Interativos:** pedestal baixo com ícone SVG central, posicionados ao longo das alas. Estados visuais:
  - *Não visitado:* contorno / apagado.
  - *Biografia lida:* preenchimento parcial + anel incompleto.
  - *Concluído:* sólido na cor da era + selo/check + ponte ativa.
- **Clique no totem:** abre o `BiographyDrawer`, painel lateral deslizante sobre o mapa (o mapa continua visível); o botão interno abre o desafio.
- **HUD Superior Minimalista:**
  - Contador de desafios concluídos (`X / 12`).
  - **Botão / Badge do Acervo SGBD (`X / 12 cartões`):** ícone estilizado de cilindro de banco de dados / baú com indicador luminoso sempre que um novo cartão for desbloqueado.
  - Filtro rápido por área (**Todas** · **S** · **T** · **E** · **M**). Classificação das 12 jogáveis:

    | Personagem | Áreas |
    | :--- | :--- |
    | Merit-Ptah | S |
    | Agnodice | S |
    | Hipátia de Alexandria | S, M |
    | Bettisia Gozzadini | — (fora de STEM; aparece em "Todas") |
    | Émilie du Châtelet | S, M |
    | Laura Bassi | S |
    | Ada Lovelace | T, M |
    | Marie Curie | S |
    | Lise Meitner | S |
    | Katherine Johnson | M, E |
    | Margaret Hamilton | T, E |
    | Sônia Guimarães & Sylvia dos Anjos | S, E |

### 3. Identidade Visual por Período Histórico

| Período | Personagens no Mapa | Paleta Principal | Elementos Visuais |
| :--- | :--- | :--- | :--- |
| **Antiguidade** | Merit-Ptah, Agnodice, Hipátia | Areia, terracota, lápis-lazúli e dourado fosco | Papiro, mármore grego, pedra calcária e observatório |
| **Idade Média** | Bettisia Gozzadini | Carmesim, pergaminho envelhecido e madeira escura | Arcadas de Bolonha, cátedra e selos jurídicos |
| **Iluminismo** | Émilie du Châtelet, Laura Bassi | Azul-prússia, latão, seda e marfim | Prismas, pêndulos, manuscritos e instrumentos ópticos |
| **Século XIX – Início XX** | Ada Lovelace, Marie Curie, Lise Meitner | Verde-fosforescente, cinza-chumbo e cobre | Cartões perfurados, engrenagens, chapas de raio X e diagramas nucleares |
| **Século XX – Contemporâneo** | Katherine Johnson, Margaret Hamilton, Sônia Guimarães & Sylvia dos Anjos | Azul-cobalto, grafite, ciano técnico e âmbar | Órbitas espaciais, consoles Apollo, espectros ópticos e camadas sísmicas |

### 4. Fluxo entre Biografia, Atividade e Acervo SGBD
- **Cartão Biográfico:** abre antes do desafio com contexto histórico, contribuições e botão **"Iniciar Atividade"**.
- **Moldura Padrão de Desafio (`ChallengeShell`):**
  - Barra superior com objetivo em 1 frase, botão **"Rever Biografia"**, botão de **Dica em 2 níveis (`?`)** (Nível 1: conceito; Nível 2: passo prático) e botão **"Reiniciar"**.
  - Área central jogável ocupando ~80% da tela.
- **Tela de Conclusão:** apresenta o conceito STEM aplicado, libera visualmente a animação de envio do novo cartão para o **ícone do SGBD** no topo e oferece navegação para a próxima personagem ou retorno ao mapa.