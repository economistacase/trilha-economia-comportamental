# Trilha de Economia Comportamental 🧠

**Autoria:** Raimundo Casé — Economista

Uma trilha de aprendizagem **interativa** sobre Economia Comportamental para pessoas curiosas, sem pré-requisitos e sem fórmulas. Aprende-se **testando a própria mente**: a isca da bilheteria, o cara ou coroa, o Eu de Hoje contra o Eu do Futuro, uma sala de crise, um labirinto de cancelamento e uma cidade com IPTU atrasado.

É a trilha irmã da [Trilha de Teoria dos Jogos](https://economistacase.github.io/trilha-teoria-dos-jogos/) e usa a mesma estrutura.

Site 100% estático (HTML + CSS + JavaScript puro, sem build), pronto para o **GitHub Pages**.

## Conteúdo

| Módulo | Tema | Atividades |
|---|---|---|
| **0 · Abertura** | O que é Economia Comportamental? | Teste relâmpago, cards de conceitos, primeira matriz, vídeos, quiz |
| **1 · Básico** | As Armadilhas da Mente no Dia a Dia | Roda da sorte (ancoragem), bilheteria (chamariz), cara ou coroa (aversão à perda), dois restaurantes (manada), vídeos, quiz |
| **2 · Intermediário** | Como o Contexto Molda Nossas Escolhas | Simulador de enquadramento, Eu de Hoje vs. Eu do Futuro, insistir ou sair (custo afundado), estudo de caso com matriz comparativa, vídeos, quiz |
| **3 · Avançado Aplicado** | Arquitetura de Escolhas no Mundo Real | Redesenhe o ambiente (nudges), matriz de impacto, sala de crise, labirinto do cancelamento (sludge), Desafio Final com Perfil de Decisor, vídeos, quiz |

**Gamificação:** pontos, 15 medalhas, 4 níveis, barra de progresso e desbloqueio sequencial, salvos no `localStorage`. Em **Conquistas** há o “Modo livre”, que libera tudo (útil para professores), e o botão para apagar o progresso.

## Como rodar no computador

O site usa módulos JavaScript, que **não funcionam abrindo o `index.html` com duplo clique**. Use um servidor local:

```bash
python -m http.server 8000
# depois abra http://localhost:8000
```

No VS Code, a extensão “Live Server” também serve.

## Estrutura

```
/
├── index.html              # casca da aplicação
├── manifest.webmanifest    # base para instalar como app (PWA)
├── assets/css/
│   ├── tokens.css          # 🎨 cores, fontes, sombras (identidade visual)
│   ├── base.css            # layout geral e páginas
│   ├── components.css      # botões, matrizes, quiz, vídeos, avisos
│   └── sims.css            # elementos das simulações
├── data/                   # ✏️ TODO O CONTEÚDO EDITÁVEL
│   ├── config.js           # cadastro e contato
│   ├── modules.js          # módulos, etapas e textos
│   ├── videos.js           # vídeos do YouTube
│   ├── quizzes.js          # perguntas dos quizzes
│   ├── matrices.js         # matrizes de decisão e de impacto
│   ├── simulations.js      # textos e números das simulações
│   ├── cases.js            # estudo de caso e Desafio Final
│   ├── achievements.js     # medalhas, níveis e pontuação
│   └── references.js       # fontes (página #/referencias)
├── integracoes/google-sheets/Codigo.gs   # cadastro na planilha (opcional)
└── js/
    ├── main.js, router.js
    ├── core/               # estado e regras, SEM interface
    ├── ui/                 # componentes reutilizáveis (decisionMatrix, quiz, videoCard…)
    ├── sims/               # uma simulação por arquivo
    └── pages/              # trilha, etapa, conquistas, cadastro, referências, privacidade
```

**Regra de ouro:** para mudar *conteúdo*, mexa só em `/data`. Para mudar *visual*, comece por `assets/css/tokens.css`.

## Como editar

### 🎬 Vídeos: `data/videos.js`

Troque o `youtubeId`, que é o código do link: em `https://www.youtube.com/watch?v=SBV7FYx_5L4`, é `SBV7FYx_5L4`.

- **Critério da trilha:** até 10 minutos, em português ou com legenda em português feita pelo canal. Confira em ⚙️ → Legendas; a “traduzida automaticamente” não conta.
- Em vídeo de outro idioma, acrescente `subtitles: true` para abrir com a legenda ligada.
- Enquanto o ID começar com `INSIRA_`, `COLE_`, `SEU_`, `TODO` ou `XXX`, o card mostra “Vídeo em breve”.
- De tempos em tempos, confira se os vídeos continuam no ar.

### ❓ Quizzes: `data/quizzes.js`

Cada pergunta tem `question`, `correctId` e `options` (com `id`, `text` e `feedback`). O feedback de todas as alternativas aparece depois da resposta. **Varie a posição da resposta certa.**

### 🧮 Matrizes: `data/matrices.js`

- `type: "compare"`: linhas são situações; colunas são a previsão clássica (`a`) e o comportamento real (`b`). Modo `explore` para abrir as células; modo `diagnose` para ligar cada linha a um viés (`bias` e `why`).
- `type: "impact"`: custo × eficácia. `cost` e `effect` são a posição na lista de `costs` e `effects`, começando em 0. No modo `place`, o usuário posiciona cada ação.

Para usar numa etapa: `{ type: "matrix", id: "m3-mat-1", mode: "place", required: true }`.

### 📚 Textos e etapas: `data/modules.js`

Cada etapa é uma lista de blocos; o topo do arquivo documenta os tipos. `required: true` exige a atividade antes de concluir a etapa.

### 🏛️ Desafio Final: `data/cases.js`

Cada opção tem `price` (R$ mil), `gain` (pontos percentuais), `trust` (confiança), `scores` (dimensões do perfil) e, se quiser, `bonus` por uma decisão anterior.

> Os textos aceitam HTML simples (`<strong>`, `<em>`) e são inseridos direto na página. Use apenas conteúdo próprio e confiável.

## Cadastro de usuários (planilha Google)

O cadastro já aparece no site. **Enquanto `endpoint` estiver vazio em `data/config.js`, tudo fica só no navegador da pessoa e nada é enviado.** Para receber os cadastros e ativar o login por código:

> ⚠️ Use uma planilha **nova**, só desta trilha. O script guarda um progresso por e-mail; reaproveitar o endereço da Trilha de Teoria dos Jogos misturaria os dois.

1. Crie uma planilha no [Google Sheets](https://sheets.new) e abra **Extensões → Apps Script**.
2. Apague o código de exemplo, cole o conteúdo de `integracoes/google-sheets/Codigo.gs` e salve.
3. **Implantar → Nova implantação → App da Web**, com *Executar como: Eu* e *Quem pode acessar: Qualquer pessoa*. Autorize.
4. Copie a URL que termina em `/exec` para `endpoint`, em `data/config.js`.
5. No editor do Apps Script, execute a função `autorizarEmail` uma vez, para permitir o envio dos códigos.
6. Publique e faça um cadastro de teste.

Para dispensar o cadastro, use `required: false`. Se mudar o que é coletado, atualize também `js/pages/privacy.js`.

## Publicar no GitHub Pages

```bash
git init
git add .
git commit -m "Trilha de Economia Comportamental"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/trilha-economia-comportamental.git
git push -u origin main
```

Depois, em **Settings → Pages**, escolha “Deploy from a branch”, `main` e `/ (root)`.

O `.gitignore` impede o envio dos PDFs dos livros, que são protegidos por direitos autorais, e dos rascunhos `.txt`.

## Rumo ao app (PWA / Capacitor)

- `js/core/` não usa a interface e pode ser reaproveitado.
- `js/core/storage.js` é o único ponto que toca o `localStorage`. No Capacitor, troque por `@capacitor/preferences`.
- As chaves usam o prefixo `ec-trilha:`, porque as trilhas publicadas no mesmo domínio dividem o armazenamento.
- Nada depende de *hover*. Para funcionar offline como PWA, falta um *service worker*.

## Créditos

Criado por **Raimundo Casé — Economista**. As fontes dos estudos estão na página **Referências** do site (`data/references.js`). Números marcados como ilustrativos são didáticos. Os vídeos pertencem aos seus canais e são apenas incorporados.
