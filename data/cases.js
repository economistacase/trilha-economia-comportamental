// data/cases.js
// Estudo de caso do Módulo 2 e Desafio Final do Módulo 3.

export const cases = [
  {
    id: "academia",
    tag: "Consumo e saúde",
    title: "A Academia Boa Forma",
    context: "A dona da academia do bairro contratou você para entender os clientes. Eles pagam planos que não usam, treinam machucados e mudam de ideia por causa de um cartaz. Um manual clássico diria que nada disso deveria acontecer.",
    task: "<strong>Sua missão:</strong> compare a previsão clássica (azul) com o comportamento real (rosa) e depois diagnostique qual viés explica a diferença em cada linha.",
    matrixId: "m2-mat-1",
    after: "<strong>O padrão por trás dos casos:</strong> a teoria clássica olha só para números e consequências futuras. As pessoas também reagem ao <em>quando</em>, ao <em>já paguei</em>, ao <em>como foi dito</em> e à <em>origem do dinheiro</em>.",
    questions: [
      {
        id: "m2-case-q1",
        context: "Estudo de caso",
        question: "A dona quer que os clientes realmente treinem mais, sem enganar ninguém. Qual medida usa melhor o que você descobriu?",
        correctId: "b",
        options: [
          { id: "a", text: "Dificultar o cancelamento para as pessoas não desistirem.", feedback: "Isso prende o pagamento, não o hábito. É o tipo de fricção que você vai estudar no Módulo 3, o sludge." },
          { id: "b", text: "Deixar a próxima aula já agendada ao fim de cada treino, com opção de desmarcar.", feedback: "O Eu de Hoje, animado, decide pelo Eu de Amanhã. A opção padrão passa a ser treinar, e sair continua fácil." },
          { id: "c", text: "Enviar um relatório anual sobre os benefícios do exercício.", feedback: "Os clientes já sabem que faz bem. O obstáculo é o viés do presente, não a falta de informação." }
        ]
      }
    ]
  },

  {
    id: "iptu",
    title: "Desafio Final: Arquiteto de Escolhas",
    intro: "Em <strong>Vila Esperança</strong>, 38 de cada 100 contribuintes estão com o IPTU atrasado, e faltam recursos para a creche e o posto de saúde. A prefeitura entregou o problema a você, com um orçamento de <strong>R$ 100 mil</strong> e três decisões. Os números são ilustrativos.",
    matrixId: "m3-mat-final",
    budget: 100, // em R$ mil
    baseline: 62, // % em dia no início
    trustStart: 60, // confiança da população (0 a 100)
    dimensions: {
      etica: { label: "Ética e respeito", color: "var(--brand)" },
      evidencia: { label: "Uso de evidência", color: "var(--a)" },
      eficiencia: { label: "Eficiência", color: "var(--gold)" },
      firmeza: { label: "Mão firme", color: "var(--b)" }
    },
    // price em R$ mil · gain em pontos percentuais · trust soma à confiança
    // bonus: ganho extra (ou perda) conforme a opção escolhida antes
    decisions: [
      {
        id: "carta",
        title: "1. A mensagem",
        story: "A carta atual tem quatro páginas de linguagem jurídica, e a forma de pagar aparece só no fim. Muita gente nem abre.",
        question: "O que você faz primeiro?",
        options: [
          { id: "simples", label: "Carta de uma página: valor, prazo, código para pagar e a frase (verdadeira) “a maioria dos moradores do seu bairro já pagou”.", cost: 0, effect: 0, price: 15, gain: 9, trust: 5, why: "Reduz o atrito e usa a norma social. Cartas assim já funcionaram em testes no Reino Unido.", outcome: "Os telefones da prefeitura pararam de tocar com dúvidas, e os pagamentos começaram a entrar.", scores: { etica: 1, evidencia: 2, eficiencia: 2 } },
          { id: "ameaca", label: "Carta mais dura, em vermelho, com ameaça de leilão do imóvel.", cost: 0, effect: 2, price: 15, gain: 3, trust: -15, why: "É barata, mas o medo faz parte das pessoas evitar o assunto, e a ameaça nem sempre é real.", outcome: "Alguns correram para pagar. Outros, assustados, deixaram o envelope fechado na gaveta.", scores: { firmeza: 3, etica: -2 } },
          { id: "tv", label: "Campanha de TV com um artista famoso: “Pague seu IPTU!”", cost: 2, effect: 2, price: 50, gain: 3, trust: 2, why: "Alcança todos, inclusive quem já paga, e não facilita o pagamento de ninguém.", outcome: "Todo mundo comentou o comercial. Poucos sabiam como pagar depois de assistir.", scores: { eficiencia: -2, evidencia: -1, etica: 1 } }
        ]
      },
      {
        id: "pagamento",
        title: "2. O caminho para pagar",
        story: "Descobriu-se que muitos querem pagar, mas não têm o valor inteiro de uma vez. E o parcelamento exige ir a três guichês.",
        storyAfter: {
          simples: "Como a carta trouxe mais gente ao atendimento, os três guichês viraram o novo gargalo.",
          ameaca: "Com o susto da carta, muitos chegam ao balcão na defensiva.",
          tv: "A campanha consumiu metade do orçamento, e a fila dos guichês continua igual."
        },
        question: "Como você redesenha o pagamento?",
        options: [
          { id: "parcelamento", label: "Parcelamento já preenchido no celular: a pessoa confere e aceita em 1 clique, ou muda o que quiser.", cost: 1, effect: 0, price: 35, gain: 10, trust: 6, why: "Tira o sludge do caminho e oferece um bom padrão, com escolha livre.", outcome: "O parcelamento que levava uma manhã passou a levar dois minutos.", scores: { etica: 2, eficiencia: 1, evidencia: 1 }, bonus: { simples: 3 } },
          { id: "automatico", label: "Débito automático na conta de todos, com um aviso discreto no rodapé do site.", cost: 0, effect: 0, price: 10, gain: 12, trust: -30, why: "Eficaz e barato no papel. Mas um padrão escondido, sem consentimento, não é nudge: é abuso.", outcome: "A arrecadação subiu rápido. Uma semana depois, contas no vermelho viraram manchete, e a Justiça foi acionada.", scores: { eficiencia: 3, etica: -4, firmeza: 1 } },
          { id: "desconto", label: "Desconto de 30% para todos os atrasados.", cost: 2, effect: 1, price: 50, gain: 7, trust: -5, why: "Atrai pagamentos agora, mas quem pagou em dia se sente bobo, e atrasar vira bom negócio.", outcome: "Houve fila para aproveitar. Na padaria, quem pagou em dia prometeu atrasar no ano que vem.", scores: { eficiencia: -2, etica: 1, firmeza: -2 } }
        ]
      },
      {
        id: "restante",
        title: "3. Quem ainda não pagou",
        story: "Sobrou um grupo que não respondeu a nada. Uns esqueceram, outros não podem pagar e alguns simplesmente não querem.",
        storyAfter: {
          parcelamento: "Com o parcelamento fácil, o grupo restante é menor e mais fácil de entender.",
          automatico: "Depois da polêmica do débito, qualquer mensagem da prefeitura é vista com desconfiança.",
          desconto: "Parte do grupo está apenas esperando o próximo desconto."
        },
        question: "Qual é o seu último movimento?",
        options: [
          { id: "teste", label: "Testar lembretes por SMS em metade dos bairros, comparar com a outra metade e oferecer atendimento social a quem não pode pagar.", cost: 0, effect: 1, price: 15, gain: 6, trust: 8, why: "Separa quem esqueceu de quem não pode e mostra, com dados, o que funciona.", outcome: "O SMS funcionou bem num bairro e quase nada em outro. Agora você sabe onde investir.", scores: { evidencia: 3, etica: 2 }, bonus: { automatico: -3 } },
          { id: "protesto", label: "Protestar em cartório todas as dívidas restantes, com multa máxima.", cost: 1, effect: 1, price: 30, gain: 7, trust: -12, why: "Alcança quem pode e não quer pagar, mas atinge do mesmo jeito quem esqueceu e quem não pode.", outcome: "Os devedores contumazes apareceram. Famílias em aperto também ficaram com o nome sujo.", scores: { firmeza: 3, eficiencia: 1, evidencia: -1, etica: -2 } },
          { id: "expandir", label: "Repetir tudo em dobro, sem esperar para medir.", cost: 2, effect: 2, price: 50, gain: 3, trust: -2, why: "Parece ação, mas insiste sem saber o que funcionou. Lembra o excesso de confiança?", outcome: "O relatório final tem muitos números de cartas enviadas e nenhum sobre o que deu resultado.", scores: { evidencia: -5, eficiencia: -3 } }
        ]
      }
    ],
    profiles: [
      {
        id: "arquiteto-etico",
        title: "Arquiteto Ético",
        icon: "⚖️",
        weights: { etica: 1.2, evidencia: 1.2, eficiencia: 0.4, firmeza: -0.5 },
        description: "Você facilita a vida de quem quer acertar, respeita a liberdade de escolha e testa antes de expandir. É a combinação que gera resultado e confiança.",
        tip: "Continue perguntando se a mudança seria aceita caso saísse na primeira página do jornal."
      },
      {
        id: "engenheiro-resultados",
        title: "Engenheiro de Resultados",
        icon: "⚙️",
        weights: { eficiencia: 1.8, etica: -0.8, firmeza: 0.2 },
        description: "Você busca o maior efeito pelo menor custo. É uma força, mas o atalho mais eficaz às vezes passa por cima do consentimento das pessoas.",
        tip: "Antes de aplicar, faça o teste da transparência: funcionaria se todos soubessem?"
      },
      {
        id: "xerife",
        title: "Xerife da Cobrança",
        icon: "🛡️",
        weights: { firmeza: 1.8, etica: -0.4 },
        description: "Você acredita em regra e punição. Isso alcança quem age de má-fé, mas trata do mesmo jeito quem esqueceu e quem não pode pagar.",
        tip: "Tente primeiro remover obstáculos. A mão firme rende mais quando sobra só quem não quer pagar."
      },
      {
        id: "bem-intencionado",
        title: "Gestor Bem-Intencionado",
        icon: "🎈",
        weights: { eficiencia: -1.2, evidencia: -0.8, firmeza: -0.6, etica: 0.2 },
        description: "Você quer ajudar e pensa grande, mas confia mais na intenção do que na evidência. O orçamento vai embora antes de se saber o que funciona.",
        tip: "Comece pequeno, meça e só então amplie. Um bom teste custa menos que uma grande campanha."
      }
    ]
  }
];

export function getCaseById(id) {
  return cases.find((c) => c.id === id) || null;
}
