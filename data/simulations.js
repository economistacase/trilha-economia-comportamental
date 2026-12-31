// data/simulations.js
// Textos e números das simulações. A lógica de cada uma está em js/sims/.
// Dados "ilustrativos" são didáticos; os demais têm fonte em data/references.js.

export const simulations = {
  // ------------------------------------------------------------ Módulo 0
  "opening-test": {
    title: "Teste relâmpago",
    story: "Duas perguntas rápidas. Responda com o primeiro palpite que vier à cabeça.",
    questions: [
      {
        id: "raquete",
        text: "Uma raquete e uma bolinha custam, juntas, <strong>R$ 110</strong>. A raquete custa <strong>R$ 100 a mais</strong> que a bolinha. Quanto custa a bolinha?",
        options: [
          { id: "10", label: "R$ 10" },
          { id: "5", label: "R$ 5" },
          { id: "1", label: "R$ 1" }
        ],
        correctId: "5",
        intuitiveId: "10",
        explanation: "Se a bolinha custasse R$ 10, a raquete custaria R$ 110 e as duas somariam R$ 120. Com a bolinha a <strong>R$ 5</strong>, a raquete sai por R$ 105, e o total fecha em R$ 110."
      },
      {
        id: "desconto",
        text: "O mesmo tênis em duas lojas, com o mesmo preço de tabela. A Loja A dá <strong>50% e mais 20% no caixa</strong>. A Loja B dá <strong>65% de uma vez</strong>. Onde ele sai mais barato?",
        options: [
          { id: "a", label: "Loja A (50% + 20%)" },
          { id: "b", label: "Loja B (65%)" },
          { id: "igual", label: "Dá na mesma" }
        ],
        correctId: "b",
        intuitiveId: "a",
        explanation: "Os 20% incidem sobre o preço já reduzido. Num tênis de R$ 200, a Loja A cobra R$ 80 (desconto real de 60%) e a <strong>Loja B cobra R$ 70</strong>."
      }
    ],
    insight: "Reparou como uma resposta pronta aparece antes da conta? É o <strong>Sistema 1</strong>, rápido e confiante. Para checar, é preciso acordar o <strong>Sistema 2</strong>, que dá mais trabalho. O problema da raquete é uma versão em reais de um teste clássico, e mesmo em universidades muito concorridas grande parte dos alunos cai nele."
  },

  // ------------------------------------------------------------ Módulo 1
  anchoring: {
    title: "A roda da sorte",
    story: "Gire a roda e depois responda a uma pergunta que não tem nada a ver com ela.",
    anchors: [10, 65], // a roda só para nestes números, como no experimento original
    question: "Que porcentagem dos países-membros da ONU fica na África?",
    truth: 28,
    study: { low: 25, high: 45 },
    insight: "A roda era “viciada”: só para em 10 ou 65, como no experimento de Kahneman e Tversky. Quem viu o 10 estimou, em média, <strong>25%</strong>; quem viu o 65, <strong>45%</strong>. Um número sorteado não informa nada e, mesmo assim, puxa a resposta. Isso é <strong>ancoragem</strong>.",
    note: "Seu palpite sozinho não prova o efeito, que aparece na média de muita gente. Mas agora você sabe de onde pode vir o primeiro número numa negociação."
  },
  decoy: {
    title: "A bilheteria",
    story: "Você está na fila do cinema. Escolha como escolheria de verdade.",
    without: [
      { id: "p", icon: "🍿", label: "Pequena", price: 15, detail: "Um saquinho" },
      { id: "g", icon: "🍿🍿🍿", label: "Grande", price: 28, detail: "Um balde" }
    ],
    decoy: { id: "m", icon: "🍿🍿", label: "Média", price: 26, detail: "Meio balde" },
    question: "Alguém compra a Média? Para que ela está no cardápio?",
    answers: [
      { id: "opcao", label: "Para dar mais opções a quem tem fome média.", ok: false, feedback: "Parece gentileza, mas por R$ 2 a mais leva-se o dobro. Quase ninguém tem motivo para escolher a Média." },
      { id: "isca", label: "Para fazer a Grande parecer um ótimo negócio.", ok: true, feedback: "Isso! A Média existe para ser comparada e perder. Ela é a isca." },
      { id: "erro", label: "É um erro de quem fez a tabela de preços.", ok: false, feedback: "Não é erro. O preço foi colocado colado no da Grande de propósito." }
    ],
    study: {
      title: "O teste da revista (dados reais)",
      text: "Dan Ariely mostrou ofertas de assinatura da revista <em>The Economist</em> a dois grupos de 100 estudantes. Só um grupo viu a opção isca: “só impressa”, pelo mesmo preço do pacote completo.",
      rows: [
        { label: "Só digital (US$ 59)", without: 68, with: 16 },
        { label: "Só impressa (US$ 125), a isca", without: null, with: 0 },
        { label: "Impressa + digital (US$ 125)", without: 32, with: 84 }
      ]
    },
    insight: "Ninguém quis a isca, mas a presença dela virou o jogo: o pacote mais caro foi de <strong>32 para 84</strong> escolhas. Defesa prática: elimine primeiro a opção que ninguém escolheria e compare só o que sobrou."
  },
  "loss-coin": {
    title: "Cara ou coroa",
    story: "Uma moeda honesta. Se der coroa, você perde <strong>R$ 100</strong>. Se der cara, você ganha o valor da oferta. Vamos aumentando até você topar.",
    loss: 100,
    offers: [100, 120, 150, 200, 250, 300, 400],
    insight: "Para uma calculadora, qualquer prêmio acima de R$ 100 já compensaria. Mas a maioria das pessoas só topa perto de <strong>R$ 200</strong>: em média, perder pesa de <strong>1,5 a 2,5 vezes</strong> mais do que ganhar a mesma quantia. É a <strong>aversão à perda</strong>.",
    note: "Não há resposta errada. Recusar é sensato se R$ 100 fariam falta no fim do mês."
  },
  herd: {
    title: "Dois restaurantes",
    story: "Você chega com fome a uma cidade desconhecida. Um colega que conhece a região comentou: <strong>“acho o Cantina Azul um pouco melhor”</strong>.",
    a: { name: "Cantina Azul", icon: "🔵" },
    b: { name: "Bistrô Rosa", icon: "🌸" },
    rounds: [
      { a: 0, b: 0, text: "São 19h. Os dois estão vazios." },
      { a: 0, b: 4, text: "Outro dia, 19h30. Há gente esperando no Bistrô Rosa." },
      { a: 1, b: 14, text: "Outro dia, 20h. A fila do Bistrô Rosa dobra a esquina." }
    ],
    reveal: "Sabe como a fila começou? As <strong>duas primeiras pessoas escolheram no cara ou coroa</strong>. A terceira viu duas pessoas e foi atrás. A quarta viu três… A fila inteira continha quase nenhuma informação sobre a comida.",
    insight: "Isso é uma <strong>cascata</strong>: cada um age de forma razoável ao seguir os outros, mas o grupo pode errar junto. O mesmo mecanismo ajuda a inflar modismos, boatos e bolhas financeiras. A pergunta útil é: <em>essas pessoas sabem de algo ou só estão se copiando?</em>"
  },

  // ------------------------------------------------------------ Módulo 2
  framing: {
    title: "Simulador de enquadramento",
    story: "Dê uma nota de 1 a 5 para cada situação. Vá no instinto, sem voltar atrás.",
    question: "Quanto você apoiaria ou aceitaria isso?",
    pairs: [
      { id: "cirurgia", tag: "Saúde", title: "Cirurgia", pos: "Um médico recomenda uma cirurgia e diz: “de cada 100 pacientes, <strong>90 estão vivos</strong> depois de cinco anos”.", neg: "Um médico recomenda uma cirurgia e diz: “de cada 100 pacientes, <strong>10 morrem</strong> em até cinco anos”." },
      { id: "justica", tag: "Justiça", title: "Programa de ressocialização", pos: "Um programa para ex-detentos em que <strong>7 em cada 10 não voltam</strong> a cometer crimes.", neg: "Um programa para ex-detentos em que <strong>3 em cada 10 voltam</strong> a cometer crimes." },
      { id: "comida", tag: "Consumo", title: "Hambúrguer", pos: "Um hambúrguer com o selo <strong>“80% livre de gordura”</strong>.", neg: "Um hambúrguer com o aviso <strong>“contém 20% de gordura”</strong>." }
    ],
    order: [["cirurgia", "pos"], ["justica", "neg"], ["comida", "pos"], ["justica", "pos"], ["comida", "neg"], ["cirurgia", "neg"]],
    insight: "Os números de cada par são idênticos; só mudou a moldura. Estudos mostram que até <strong>médicos</strong> recomendam mais uma operação quando ouvem “90 estão vivos” do que “10 estão mortos”.",
    tip: "Antídoto: reescreva a frase do jeito oposto antes de decidir. Se a sua opinião mudar, foi a moldura que falou."
  },
  "present-bias": {
    title: "Eu de Hoje vs. Eu do Futuro",
    story: "Responda como se o dinheiro fosse de verdade e o pagamento, garantido.",
    choices: [
      { id: "agora", text: "O que você prefere?", small: "R$ 100 hoje", large: "R$ 120 daqui a 1 mês" },
      { id: "depois", text: "E agora?", small: "R$ 100 daqui a 12 meses", large: "R$ 120 daqui a 13 meses" }
    ],
    results: {
      "small-large": "<strong>Viés do presente em ação.</strong> Nas duas perguntas, a troca é a mesma: esperar 1 mês por R$ 20 a mais. No futuro você aceitou esperar; quando a espera começava hoje, não. Daqui a um ano, o “futuro” vira “hoje”, e a tentação volta.",
      "large-large": "<strong>Escolhas coerentes e pacientes.</strong> A troca é a mesma nas duas perguntas, e você respondeu igual. Muita gente muda de ideia quando a recompensa menor está disponível hoje.",
      "small-small": "<strong>Escolhas coerentes.</strong> Você preferiu receber antes nas duas. Isso não é viés: pode refletir necessidade ou desconfiança. O viés do presente aparece quando a impaciência só surge no “hoje”.",
      "large-small": "<strong>Padrão raro.</strong> Você esperou agora, mas não no futuro. O mais comum é o contrário: impaciência com o que está perto e paciência com o que está longe."
    },
    plan: {
      text: "Agora o caso prático. Você quer poupar para a aposentadoria. Qual plano tem mais chance de dar certo?",
      options: [
        { id: "forca", label: "Decidir todo mês quanto sobra para guardar.", feedback: "Todo mês o Eu de Hoje vota, e costuma ganhar. É o plano que mais depende de força de vontade." },
        { id: "segunda", label: "Começar com 10% do salário a partir do mês que vem.", feedback: "A intenção é ótima, mas, quando o mês chega, a perda no salário é imediata e o plano tende a ser adiado." },
        { id: "aumento", label: "Combinar hoje que parte de cada aumento futuro irá para a poupança.", feedback: "O compromisso é assumido agora, o esforço fica para depois e o salário nunca diminui. Ele usa o viés a seu favor." }
      ],
      insight: "O terceiro plano existe: é o <strong>Poupe Mais Amanhã</strong>, de Richard Thaler e Shlomo Benartzi. Numa empresa, quem aderiu passou de <strong>3,5% para 13,6%</strong> do salário poupados em cerca de três anos e meio."
    }
  },
  "sunk-cost": {
    title: "Insistir ou sair?",
    story: "Seis decisões rápidas. Pense só no que faria de verdade.",
    pairs: [
      {
        id: "filme", tag: "Consumo", title: "O filme ruim",
        a: { text: "Você <strong>pagou R$ 50</strong> no ingresso. Com 30 minutos, o filme é péssimo.", yes: "Fico até o fim", no: "Vou embora" },
        b: { text: "Você <strong>ganhou o ingresso</strong> num sorteio. Com 30 minutos, o filme é péssimo.", yes: "Fico até o fim", no: "Vou embora" },
        same: "Você decidiu igual nos dois casos. O ingresso já está pago (ou foi grátis): o que resta decidir é como usar a próxima hora e meia.",
        diff: "Sua decisão mudou por causa de um dinheiro que não volta em nenhum dos casos. O filme é igualmente ruim nos dois."
      },
      {
        id: "jogador", tag: "Esportes", title: "O jogador caro",
        a: { text: "Seu clube <strong>pagou R$ 30 milhões</strong> num atacante que não rende há um ano. Um garoto da base está melhor nos treinos.", yes: "Escalo o atacante", no: "Escalo o garoto" },
        b: { text: "Um atacante que <strong>veio de graça</strong> não rende há um ano. Um garoto da base está melhor nos treinos.", yes: "Escalo o atacante", no: "Escalo o garoto" },
        same: "Você decidiu igual. O valor da contratação não faz gol; o que conta é o rendimento daqui para frente.",
        diff: "O preço pago no passado pesou na escalação. Não é só você: um estudo com a NBA viu que atletas mais caros jogavam mais do que o desempenho justificava."
      },
      {
        id: "ingresso", tag: "Contabilidade mental", title: "A noite no teatro",
        a: { text: "Na porta do teatro, você percebe que <strong>perdeu o ingresso de R$ 100</strong> já comprado. Compra outro?", yes: "Compro outro", no: "Volto para casa" },
        b: { text: "Na porta do teatro, você percebe que <strong>perdeu uma nota de R$ 100</strong>. Ainda compra o ingresso?", yes: "Compro o ingresso", no: "Volto para casa" },
        same: "Você decidiu igual. Nos dois casos, está R$ 100 mais pobre e diante da mesma pergunta: a peça vale R$ 100?",
        diff: "A perda é a mesma, mas foi parar em “caixinhas” diferentes. No estudo original, só 46% comprariam outro ingresso, contra 88% dos que perderam a nota."
      }
    ],
    order: [["filme", "a"], ["jogador", "b"], ["ingresso", "a"], ["jogador", "a"], ["ingresso", "b"], ["filme", "b"]],
    insight: "<strong>Custo afundado</strong> é o que já foi gasto e não volta. <strong>Contabilidade mental</strong> são as caixinhas em que guardamos cada gasto na cabeça.",
    tip: "Pergunta-antídoto: “se eu estivesse começando hoje, do zero, escolheria isto?”"
  },

  // ------------------------------------------------------------ Módulo 3
  "choice-redesign": {
    title: "Redesenhe o ambiente",
    story: "Você cuida de três ambientes. Em cada um, escolha <strong>uma</strong> mudança e veja o efeito. Os percentuais são ilustrativos.",
    scenes: [
      {
        id: "previdencia", icon: "🏦", title: "Previdência da empresa", metric: "Funcionários no plano", base: 45,
        text: "O plano é bom e a empresa contribui junto, mas é preciso preencher um formulário para entrar. Menos da metade adere.",
        options: [
          { id: "palestra", label: "Dar uma palestra sobre aposentadoria", result: 50, kind: "info", feedback: "Todos saem animados… e o formulário continua na gaveta. Informação ajuda, mas não vence a inércia sozinha." },
          { id: "padrao", label: "Inscrever automaticamente, com aviso claro e saída em 1 clique", result: 88, kind: "nudge", feedback: "A opção padrão trabalha por você. Quem não quer sai fácil; quem só estava adiando fica protegido." },
          { id: "obrigar", label: "Tornar o plano obrigatório", result: 100, kind: "regra", feedback: "Funciona, mas não é nudge: tirou a escolha de quem tem motivo para não aderir, como alguém pagando dívidas caras." }
        ]
      },
      {
        id: "cantina", icon: "🍎", title: "Cantina da escola", metric: "Alunos que pegam fruta", base: 20,
        text: "As frutas ficam no fim do balcão, depois dos salgados. A direção quer lanches melhores.",
        options: [
          { id: "ordem", label: "Pôr as frutas no começo da fila, na altura dos olhos", result: 38, kind: "nudge", feedback: "Nada foi proibido e nada ficou mais caro. O livro Nudge abre com uma história assim: mudar a posição dos alimentos altera o consumo." },
          { id: "proibir", label: "Proibir a venda de salgados", result: 45, kind: "regra", feedback: "Pode ser uma decisão legítima, mas é uma proibição, não um nudge. E parte dos alunos passa a comprar fora." },
          { id: "cartaz", label: "Colar cartazes com a tabela nutricional", result: 22, kind: "info", feedback: "Com fome e pressa, quase ninguém lê tabela. É o Sistema 1 que está na fila." }
        ]
      },
      {
        id: "imposto", icon: "✉️", title: "Carta do imposto atrasado", metric: "Pagam em 30 dias", base: 34,
        text: "A carta atual tem quatro páginas de linguagem jurídica. A forma de pagar aparece no fim.",
        options: [
          { id: "ameaca", label: "Aumentar o tom de ameaça", result: 36, kind: "info", feedback: "Num teste em Minnesota (EUA), ameaçar com punição não teve efeito relevante." },
          { id: "anistia", label: "Perdoar metade da dívida", result: 48, kind: "incentivo", feedback: "Atrai pagamentos, mas custa caro e ensina que vale a pena atrasar. É um incentivo financeiro, não um nudge." },
          { id: "simples", label: "Carta de uma página, com o valor, o código para pagar e “a maioria dos seus vizinhos já pagou”", result: 47, kind: "nudge", feedback: "Simplicidade somada à norma social. Em Minnesota, só a informação de que mais de 90% pagavam em dia mudou o comportamento. Condição: a frase precisa ser verdadeira." }
        ]
      }
    ],
    kinds: { nudge: "👉 Nudge", info: "📄 Informação", regra: "🚫 Obrigação ou proibição", incentivo: "💰 Incentivo financeiro" },
    insight: "Um <strong>nudge</strong> muda o ambiente da decisão de forma previsível, <strong>sem proibir nada nem mexer muito no bolso</strong>, e deve ser fácil de recusar. Repare que ele nem sempre produz o maior número: leis e incentivos também têm o seu lugar."
  },
  "crisis-room": {
    title: "Sala de crise",
    story: "Imagens de satélite mostram tropas do país vizinho perto da fronteira. O chefe da inteligência abre a reunião: <strong>“Eles vão nos atacar.”</strong> Você tem tempo de pedir só <strong>3 relatórios</strong>.",
    confidenceQuestion: "Qual a chance de ser um ataque?",
    maxPicks: 3,
    evidence: [
      { id: "fotos", icon: "🛰️", label: "Mais fotos das tropas na fronteira", tests: false, finding: "Muitos soldados e veículos. Isso ocorre tanto num ataque quanto num exercício militar." },
      { id: "calendario", icon: "📅", label: "Calendário de exercícios militares da região", tests: true, finding: "O exercício anual estava anunciado há seis meses para esta semana, neste local." },
      { id: "discurso", icon: "📢", label: "Trechos agressivos de discursos do vizinho", tests: false, finding: "Há frases duras. Mas elas aparecem todos os anos, inclusive em períodos de paz." },
      { id: "logistica", icon: "⛽", label: "Estoques de combustível e hospitais de campanha", tests: true, finding: "Nenhum reforço. Uma invasão exigiria muito combustível e leitos de emergência." },
      { id: "general", icon: "🎖️", label: "Opinião do general que já previa o ataque", tests: false, finding: "Ele tem certeza absoluta. Ele também tinha certeza nas três crises anteriores." },
      { id: "diabo", icon: "😈", label: "Parecer de um analista encarregado de discordar", tests: true, finding: "Ele aponta que nenhuma família de diplomata deixou o país, sinal comum antes de conflitos." }
    ],
    truth: "Era um <strong>exercício militar anunciado</strong>. Responder com um ataque preventivo teria começado uma guerra por engano.",
    good: "Você pediu {n} relatórios capazes de <strong>derrubar</strong> a hipótese. É assim que se testa uma ideia.",
    bad: "Você pediu {n} relatório(s) capaz(es) de derrubar a hipótese. Os outros combinavam tanto com ataque quanto com exercício: aumentam a confiança sem trazer prova. É o <strong>viés de confirmação</strong>.",
    insight: "Três vieses andam juntos em decisões de alto escalão: <strong>confirmação</strong> (procurar só o que concorda), <strong>excesso de confiança</strong> (uma história coerente parece verdade) e <strong>pensamento de grupo</strong> (ninguém quer discordar do chefe). O psicólogo Irving Janis estudou esse último a partir de fiascos como a invasão da Baía dos Porcos, em 1961."
  },
  "sludge-maze": {
    title: "Labirinto do cancelamento",
    story: "A StreamMais é fictícia, mas você talvez reconheça a experiência. Assine e depois tente cancelar.",
    service: "StreamMais",
    screens: [
      { title: "Minha conta", text: "O que você deseja fazer?", options: [{ label: "Fazer upgrade para o Premium", loop: "Oferta do Premium aberta. Não era bem isso…" }, { label: "Convidar um amigo", loop: "Convite aberto. Você volta ao menu." }, { label: "Outras configurações avançadas", next: true, quiet: true }] },
      { title: "Configurações avançadas", text: "Selecione uma opção.", options: [{ label: "Alterar idioma", loop: "Idioma mantido. Você volta ao menu." }, { label: "Pausar por 7 dias (recomendado)", loop: "Pausar não é cancelar. A cobrança continua depois." }, { label: "Gerenciar vínculo contratual", next: true, quiet: true }] },
      { title: "Poxa, já vai?", text: "Você perderá 312 filmes da sua lista e o seu desconto de cliente especial!", options: [{ label: "Quero manter meus benefícios", loop: "Que bom que você ficou! (Você volta à tela anterior.)" }, { label: "Continuar mesmo perdendo tudo", next: true, quiet: true }] },
      { title: "Conte o motivo", text: "A resposta é obrigatória para prosseguir.", options: [{ label: "Está caro", next: true }, { label: "Uso pouco", next: true }, { label: "Prefiro não dizer", loop: "Campo obrigatório. Escolha um motivo." }] },
      { title: "Uma oferta só para você", text: "Fique mais 3 meses com 30% de desconto!", options: [{ label: "ACEITAR E CONTINUAR", loop: "Você quase aceitou! O botão grande não era o de cancelar." }, { label: "não, obrigado, prefiro pagar mais caro depois", next: true, quiet: true }] },
      { title: "Tem certeza de que não deseja desistir de cancelar?", text: "Leia com atenção.", options: [{ label: "Sim, tenho certeza", next: true }, { label: "Não, cancelar", loop: "Você desistiu de cancelar?! A pergunta era confusa de propósito." }] },
      { title: "Última etapa", text: "Confirme para encerrar.", options: [{ label: "Lembrar mais tarde", loop: "Lembrete criado. A assinatura continua ativa." }, { label: "Encerrar assinatura", next: true }] }
    ],
    classify: {
      title: "Nudge ético ou sludge?",
      items: [
        { id: "lembrete", text: "O banco avisa por mensagem dois dias antes do vencimento da fatura.", answer: "nudge", feedback: "Ajuda a pessoa a fazer o que ela mesma quer: pagar em dia." },
        { id: "reembolso", text: "O reembolso existe, mas exige formulário impresso, firma reconhecida e envio pelo correio.", answer: "sludge", feedback: "O direito está lá; o atrito serve para que poucos o usem." },
        { id: "seguro", text: "Na compra da passagem, o seguro já vem marcado, em letra miúda.", answer: "sludge", feedback: "Também é uma opção padrão, mas escondida e a favor de quem vende. A técnica é a mesma dos nudges; o que muda é a intenção e a transparência." },
        { id: "porcao", text: "O aplicativo de comida mostra primeiro as opções mais saudáveis, e as outras continuam a um toque.", answer: "nudge", feedback: "Nada foi escondido e a saída é fácil. Ainda assim, vale ser transparente sobre o critério da ordem." }
      ]
    },
    insight: "Três perguntas separam um do outro: <strong>É transparente?</strong> <strong>É fácil recusar?</strong> <strong>Serve a quem decide ou só a quem desenhou?</strong>"
  },
  "final-challenge": { caseId: "iptu" }
};

export function getSimConfig(id) {
  return simulations[id] || null;
}
