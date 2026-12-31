// data/modules.js
// Estrutura da trilha: módulos → etapas → blocos de conteúdo.
// Edite textos à vontade; a interface lê tudo daqui.
//
// Tipos de bloco suportados (campo `type`):
//   lead      → parágrafo de abertura em destaque         { html }
//   text      → parágrafo(s) comuns (aceita HTML simples) { html }
//   concepts  → cards de conceitos                        { items: [{ icon, title, text }] }
//   examples  → cards de exemplos do mundo real           { items: [{ tag, title, text }] }
//   callout   → caixa de destaque                         { tone: "tip"|"example"|"warning", title, html }
//   matrix    → matriz interativa (data/matrices.js)      { id, mode: "explore"|"diagnose"|"place", required }
//   sim       → simulação jogável (data/simulations.js)   { id, required }
//   case      → estudo de caso (data/cases.js)            { id, required }
//   videos    → cards de vídeo do módulo                  { module }
//   quiz      → quiz do módulo                            { module, required }
//
// `required: true` faz o botão "Concluir etapa" só liberar depois que a atividade for feita.

export const modules = [
  {
    id: "modulo0",
    number: 0,
    level: "Abertura",
    title: "O que é Economia Comportamental?",
    subtitle: "Despertando a curiosidade",
    description: "Descubra por que pessoas inteligentes caem em pegadinhas simples, começando por você.",
    icon: "🧠",
    color: "#0f766e",
    estimatedTime: "20 min",
    steps: [
      {
        id: "m0-s1", title: "Teste relâmpago", kind: "Desafio", minutes: 2,
        blocks: [
          { type: "lead", html: "Antes de qualquer explicação, um teste. Não pense demais: responda como responderia na correria do dia." },
          { type: "sim", id: "opening-test", required: true }
        ]
      },
      {
        id: "m0-s2", title: "Não somos calculadoras", kind: "Leitura", minutes: 2,
        blocks: [
          { type: "lead", html: "A <strong>Economia Comportamental</strong> estuda como as pessoas decidem <strong>de verdade</strong>, e não como decidiriam se fossem calculadoras ambulantes." },
          { type: "text", html: "Durante muito tempo, os modelos econômicos supuseram alguém que conhece todas as opções, compara tudo e nunca se deixa levar pela emoção. Essa simplificação é útil, mas ninguém é assim às 23h, com fome e com o celular na mão. Emoções, atalhos mentais e o jeito como as opções são apresentadas moldam o que escolhemos." },
          { type: "concepts", items: [
            { icon: "⚡", title: "Sistema 1 (rápido)", text: "Automático e intuitivo. Reconhece rostos, completa frases e dá palpites sem esforço." },
            { icon: "🐢", title: "Sistema 2 (lento)", text: "Analítico e trabalhoso. Faz contas, compara contratos e confere o palpite do Sistema 1, quando não está com preguiça." },
            { icon: "⏳", title: "Racionalidade limitada", text: "Tempo, atenção e informação são finitos. Buscamos o “bom o bastante”, não o perfeito." },
            { icon: "🧭", title: "Atalhos mentais (heurísticas)", text: "Regras práticas que economizam esforço, como “se é caro, deve ser bom”. Costumam funcionar." },
            { icon: "🎯", title: "Vieses cognitivos", text: "Erros que se repetem num mesmo padrão quando o atalho falha. Por serem previsíveis, podemos nos preparar." }
          ] },
          { type: "examples", items: [
            { tag: "Comércio", title: "R$ 99,90", text: "Sabemos que é quase R$ 100, mas parece outra faixa de preço." },
            { tag: "Futebol", title: "Segurar o 1 a 0", text: "O medo de perder a vantagem pode custar a chance de ampliar." },
            { tag: "Justiça", title: "Dados e sentenças", text: "Na Alemanha, juízes experientes lançaram dados antes de opinar sobre um caso. Quem tirou 9 sugeriu, em média, 8 meses de pena; quem tirou 3, 5 meses." },
            { tag: "Políticas públicas", title: "Já vem marcado", text: "Mudar a opção padrão de um formulário pode alterar a escolha de milhões de pessoas." }
          ] },
          { type: "callout", tone: "tip", title: "Vieses não são burrice", html: "Eles são o preço de uma mente rápida. Ao longo da trilha, treine um hábito: perguntar <strong>“o que, neste ambiente, está me empurrando para esta escolha?”</strong>" }
        ]
      },
      {
        id: "m0-s3", title: "Sua primeira matriz", kind: "Interativo", minutes: 3,
        blocks: [
          { type: "text", html: "Uma <strong>matriz de decisão</strong> põe dois mundos lado a lado. Em <span class=\"tag-a\">azul</span>, a previsão clássica: o que faria alguém perfeitamente racional. Em <span class=\"tag-b\">rosa</span>, o comportamento real mais comum." },
          { type: "callout", tone: "example", title: "Experimente", html: "Toque nas seis células para ler a explicação de cada uma." },
          { type: "matrix", id: "m0-mat-1", mode: "explore", required: true }
        ]
      },
      {
        id: "m0-s4", title: "Para assistir", kind: "Vídeo", minutes: 10,
        blocks: [
          { type: "text", html: "Dois vídeos curtos para fixar as ideias. Assista quando quiser; eles não bloqueiam seu avanço." },
          { type: "videos", module: "modulo0" }
        ]
      },
      { id: "m0-s5", title: "Quiz de abertura", kind: "Quiz", minutes: 2, blocks: [{ type: "quiz", module: "modulo0", required: true }] }
    ]
  },

  {
    id: "modulo1",
    number: 1,
    level: "Básico",
    title: "As Armadilhas da Mente no Dia a Dia",
    subtitle: "Âncoras, iscas, medo de perder e manada",
    description: "Gire uma roda viciada, encare a bilheteria do cinema, aposte no cara ou coroa e decida se entra na fila.",
    icon: "🎣",
    color: "#2563eb",
    estimatedTime: "25 min",
    steps: [
      {
        id: "m1-s1", title: "Ancoragem", kind: "Simulação", minutes: 3,
        blocks: [
          { type: "lead", html: "O primeiro número que aparece vira referência para todos os outros, mesmo quando não deveria." },
          { type: "sim", id: "anchoring", required: true },
          { type: "examples", items: [
            { tag: "Comércio", title: "“De R$ 500 por R$ 299”", text: "O preço riscado está ali para fazer o outro parecer pequeno." },
            { tag: "Negociação", title: "Quem fala primeiro", text: "A proposta inicial de um salário ou de um carro usado puxa a conversa para perto dela." },
            { tag: "Justiça", title: "O valor pedido", text: "O valor pedido numa indenização pode influenciar o valor concedido." }
          ] }
        ]
      },
      {
        id: "m1-s2", title: "Efeito chamariz", kind: "Simulação", minutes: 4,
        blocks: [
          { type: "lead", html: "Às vezes uma opção está no cardápio não para ser escolhida, mas para mudar a sua opinião sobre as outras." },
          { type: "sim", id: "decoy", required: true }
        ]
      },
      {
        id: "m1-s3", title: "Aversão à perda", kind: "Simulação", minutes: 4,
        blocks: [
          { type: "lead", html: "Perder R$ 100 dói mais do que ganhar R$ 100 alegra. Quanto mais? Descubra o seu número." },
          { type: "sim", id: "loss-coin", required: true },
          { type: "examples", items: [
            { tag: "Futebol", title: "Recuar para não perder", text: "Com 1 a 0 no placar, atacar passa a parecer arriscado, mesmo quando era o que estava dando certo." },
            { tag: "Golfe", title: "Tacadas que evitam a perda", text: "Ao analisar milhões de tacadas, economistas viram que profissionais acertam mais quando jogam para não ficar acima do par." },
            { tag: "Consumo", title: "O produto encostado", text: "Trocar um aparelho ruim significa admitir a perda, então ele fica no armário." }
          ] }
        ]
      },
      {
        id: "m1-s4", title: "Efeito manada", kind: "Simulação", minutes: 4,
        blocks: [
          { type: "lead", html: "Na dúvida, olhamos para os lados. É um bom atalho, até que todos estejam olhando uns para os outros." },
          { type: "sim", id: "herd", required: true },
          { type: "callout", tone: "example", title: "Nas redes", html: "Curtidas, avaliações e “mais vendidos” são filas digitais. Antes de seguir, veja <strong>quantas</strong> pessoas opinaram e se elas <strong>experimentaram</strong> ou só repetiram." }
        ]
      },
      { id: "m1-s5", title: "Para assistir", kind: "Vídeo", minutes: 6, blocks: [{ type: "videos", module: "modulo1" }] },
      { id: "m1-s6", title: "Quiz do Módulo 1", kind: "Quiz", minutes: 3, blocks: [{ type: "quiz", module: "modulo1", required: true }] }
    ]
  },

  {
    id: "modulo2",
    number: 2,
    level: "Intermediário",
    title: "Como o Contexto Molda Nossas Escolhas",
    subtitle: "Molduras, tempo e dinheiro que não volta",
    description: "Avalie a mesma informação em duas embalagens, negocie com o seu Eu do Futuro e decida quando é hora de largar.",
    icon: "🖼️",
    color: "#7c3aed",
    estimatedTime: "35 min",
    steps: [
      {
        id: "m2-s1", title: "Efeito enquadramento", kind: "Simulação", minutes: 4,
        blocks: [
          { type: "lead", html: "“Copo meio cheio” e “copo meio vazio” descrevem a mesma água. Será que você reage igual aos dois?" },
          { type: "sim", id: "framing", required: true },
          { type: "callout", tone: "warning", title: "Na mídia", html: "“Desemprego cai para 8%” e “8 milhões seguem sem trabalho” podem falar do mesmo mês. Procure sempre o número completo por trás da manchete." }
        ]
      },
      {
        id: "m2-s2", title: "Viés do presente", kind: "Simulação", minutes: 4,
        blocks: [
          { type: "lead", html: "Dentro de você moram duas pessoas: a que faz planos e a que precisa cumpri-los." },
          { type: "sim", id: "present-bias", required: true },
          { type: "callout", tone: "tip", title: "Truques para ajudar o Eu do Futuro", html: "Deixe a poupança no <strong>débito automático</strong>, marque a academia <strong>com um amigo</strong>, divida o estudo em blocos com <strong>prazo curto</strong> e tire a tentação de perto. Mudar o ambiente cansa menos do que ter força de vontade." }
        ]
      },
      {
        id: "m2-s3", title: "Custo afundado e contabilidade mental", kind: "Simulação", minutes: 5,
        blocks: [
          { type: "lead", html: "“Já paguei, agora vou até o fim.” Poucas frases custam tão caro." },
          { type: "sim", id: "sunk-cost", required: true },
          { type: "callout", tone: "example", title: "Em grande escala", html: "Governos e empresas também insistem em obras e projetos inviáveis “porque já se gastou muito”. O avião supersônico <strong>Concorde</strong> virou o exemplo clássico, a ponto de o viés também ser chamado de <em>falácia do Concorde</em>." }
        ]
      },
      { id: "m2-s4", title: "Estudo de caso: a academia", kind: "Atividade", minutes: 6, blocks: [{ type: "case", id: "academia", required: true }] },
      { id: "m2-s5", title: "Para assistir", kind: "Vídeo", minutes: 13, blocks: [{ type: "videos", module: "modulo2" }] },
      { id: "m2-s6", title: "Quiz do Módulo 2", kind: "Quiz", minutes: 3, blocks: [{ type: "quiz", module: "modulo2", required: true }] }
    ]
  },

  {
    id: "modulo3",
    number: 3,
    level: "Avançado Aplicado",
    title: "Arquitetura de Escolhas no Mundo Real",
    subtitle: "Nudges, sludges, crises e o Desafio Final",
    description: "Redesenhe ambientes, comande uma sala de crise, escape de um labirinto de cancelamento e ajude uma cidade a recuperar o IPTU.",
    icon: "🏛️",
    color: "#b45309",
    estimatedTime: "45 min",
    steps: [
      {
        id: "m3-s1", title: "Arquitetura de escolhas e nudges", kind: "Simulação", minutes: 5,
        blocks: [
          { type: "lead", html: "Toda escolha acontece em algum ambiente, e alguém o desenhou. Não existe desenho neutro: algum item sempre vem primeiro, alguma opção sempre é a padrão." },
          { type: "sim", id: "choice-redesign", required: true },
          { type: "callout", tone: "example", title: "Doação de órgãos: o poder (e o limite) do padrão", html: "Um estudo de 2003 comparou países europeus. Na Áustria, onde a pessoa é doadora a menos que registre o contrário, o índice ficava perto de <strong>100%</strong>; na Alemanha, onde é preciso se inscrever, em <strong>12%</strong>. Mas consentimento no papel não é transplante feito: contam também os hospitais, a logística e a família. No Brasil, é a <strong>família que autoriza</strong>. Por isso, converse com a sua." }
        ]
      },
      {
        id: "m3-s2", title: "Matriz de impacto", kind: "Interativo", minutes: 4,
        blocks: [
          { type: "lead", html: "Nem toda boa ideia cabe no orçamento, e nem toda ideia cara funciona. A matriz de impacto ajuda a comparar." },
          { type: "matrix", id: "m3-mat-1", mode: "place", required: true },
          { type: "callout", tone: "tip", title: "Antes da solução, o obstáculo", html: "Pergunte por que as pessoas não fazem o que se espera: <strong>esquecem</strong>, <strong>não conseguem</strong> ou <strong>não querem</strong>? Cada resposta pede uma ação diferente." }
        ]
      },
      {
        id: "m3-s3", title: "Vieses em alta escala", kind: "Simulação", minutes: 6,
        blocks: [
          { type: "lead", html: "Quando quem erra é um tribunal, um governo ou um mercado inteiro, o viés de poucos vira problema de milhões." },
          { type: "sim", id: "crisis-room", required: true },
          { type: "examples", items: [
            { tag: "Justiça", title: "O suspeito perfeito", text: "Com um culpado em mente, a investigação pode parar de procurar outros. Revisão por quem não participou do caso ajuda." },
            { tag: "Mercados", title: "Bolhas", text: "“Todo mundo está ganhando” junta manada e excesso de confiança. O preço sobe porque sobe, até parar." },
            { tag: "Gestão", title: "Pré-mortem", text: "Antes de decidir, a equipe imagina que o plano fracassou e escreve por quê. Discordar passa a ser a tarefa." }
          ] }
        ]
      },
      {
        id: "m3-s4", title: "Nudge ético vs. sludge", kind: "Simulação", minutes: 5,
        blocks: [
          { type: "lead", html: "As mesmas técnicas que ajudam também podem prender. Quando o atrito é proposital e contra você, ele se chama <strong>sludge</strong> (“lama”, em inglês)." },
          { type: "sim", id: "sludge-maze", required: true }
        ]
      },
      { id: "m3-s5", title: "Desafio Final: Arquiteto de Escolhas", kind: "Desafio Final", minutes: 8, blocks: [{ type: "sim", id: "final-challenge", required: true }] },
      { id: "m3-s6", title: "Para assistir", kind: "Vídeo", minutes: 13, blocks: [{ type: "videos", module: "modulo3" }] },
      { id: "m3-s7", title: "Quiz final", kind: "Quiz", minutes: 3, blocks: [{ type: "quiz", module: "modulo3", required: true }] }
    ]
  }
];

export function getModuleById(id) {
  return modules.find((m) => m.id === id) || null;
}
