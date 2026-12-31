// data/matrices.js
// Dois tipos de matriz:
//   type "compare" → linhas = cenários; colunas = previsão clássica (A) × comportamento real (B).
//        rows: [{ id, label, a: { text, explanation }, b: { text, explanation }, bias, why }]
//        `bias` e `why` são usados no modo "diagnose" (o usuário liga cada linha ao viés).
//   type "impact"  → colunas = custo; linhas = eficácia. Cada item ocupa uma célula.
//        items: [{ id, short, label, cost, effect, explanation }]  (cost/effect = índices de costs/effects)

export const matrices = [
  {
    id: "m0-mat-1",
    type: "compare",
    title: "A pessoa da teoria e a pessoa de verdade",
    theme: "Cotidiano",
    concept: "Racionalidade limitada",
    description: "Três situações comuns. À esquerda, o que faria alguém perfeitamente racional. À direita, o que costuma acontecer com gente como nós.",
    rows: [
      {
        id: "despertador",
        label: "Acordar cedo para caminhar",
        a: { text: "Define o horário ideal e levanta na hora.", explanation: "Para a pessoa da teoria, o plano feito à noite continua valendo de manhã. Ela nem precisaria da função soneca." },
        b: { text: "Aperta a soneca três vezes.", explanation: "O plano foi feito por um “eu” descansado; quem decide às 6h é outro, com sono. A função soneca existe porque o autocontrole é limitado." }
      },
      {
        id: "mercado",
        label: "Escolher um iogurte entre 40 opções",
        a: { text: "Compara preço, sabor e nutrientes de todos.", explanation: "Tempo e atenção seriam ilimitados. Ninguém faz isso no mercado." },
        b: { text: "Pega o de sempre ou o da promoção.", explanation: "É um atalho mental, e um bom atalho! Ele poupa tempo. O problema aparece quando a etiqueta de “promoção” não é vantagem nenhuma." }
      },
      {
        id: "assinatura",
        label: "Teste grátis que renova sozinho",
        a: { text: "Cancela no último dia, se não valer a pena.", explanation: "A pessoa da teoria nunca esquece e não se importa de gastar cinco minutos cancelando." },
        b: { text: "Esquece e paga por meses.", explanation: "Deixar como está exige zero esforço. Quem desenha a opção padrão sabe disso." }
      }
    ]
  },
  {
    id: "m2-mat-1",
    type: "compare",
    title: "Previsão clássica × comportamento observado",
    theme: "Estudo de caso",
    concept: "Matriz de decisão comparativa",
    description: "Quatro decisões na Academia Boa Forma, do bairro. Clique nas células para comparar; depois diagnostique o viés de cada linha.",
    biases: [
      { id: "presente", label: "Viés do presente" },
      { id: "afundado", label: "Custo afundado" },
      { id: "enquadramento", label: "Efeito enquadramento" },
      { id: "contabilidade", label: "Contabilidade mental" }
    ],
    rows: [
      {
        id: "plano",
        label: "Escolher entre plano mensal e avulso",
        a: { text: "Estima as visitas e paga o mais barato por visita.", explanation: "Se a pessoa vai pouco, a diária avulsa sai mais em conta, e ela saberia disso ao assinar." },
        b: { text: "Assina o mensal, “porque agora vai”, e quase não aparece.", explanation: "Na hora de assinar, o esforço está no futuro e parece fácil. Quando o treino vira “hoje”, o sofá ganha." },
        bias: "presente",
        why: "O esforço de amanhã parece leve; o de hoje pesa. A pessoa superestima a própria disposição futura."
      },
      {
        id: "lesao",
        label: "Treinar com dor no joelho",
        a: { text: "Para e se recupera: a mensalidade já foi paga de qualquer forma.", explanation: "O valor pago não volta. O que importa é a saúde daqui para frente." },
        b: { text: "Vai mesmo assim, “para não perder o mês pago”.", explanation: "O gasto passado empurra uma decisão ruim no presente e pode piorar a lesão." },
        bias: "afundado",
        why: "Um dinheiro irrecuperável está mandando numa decisão sobre o futuro."
      },
      {
        id: "cartaz",
        label: "Reagir ao cartaz de cancelamento",
        a: { text: "“8 em 10 renovam” e “2 em 10 desistem” dizem o mesmo.", explanation: "São duas descrições do mesmo fato, então a decisão deveria ser igual." },
        b: { text: "Mais gente renova quando lê “8 em 10 renovam”.", explanation: "A frase positiva chama atenção para quem ficou; a negativa, para quem saiu." },
        bias: "enquadramento",
        why: "A informação é idêntica. Só mudou a moldura."
      },
      {
        id: "bonus",
        label: "Gastar um bônus de R$ 400",
        a: { text: "Trata como qualquer dinheiro: quita a dívida do cartão.", explanation: "R$ 400 são R$ 400. Pagar juros altos primeiro costuma render mais." },
        b: { text: "Compra um tênis novo com o “dinheiro extra” e mantém a dívida.", explanation: "O bônus entrou na caixinha “para curtir”, e a dívida ficou em outra caixinha." },
        bias: "contabilidade",
        why: "O dinheiro ganhou um rótulo, e o rótulo decidiu por ela."
      }
    ]
  },
  {
    id: "m3-mat-1",
    type: "impact",
    title: "Faltas às consultas no posto de saúde",
    theme: "Políticas públicas",
    concept: "Matriz de impacto",
    description: "Muita gente marca consulta e não aparece. Escolha uma ação e depois toque na célula em que ela se encaixa. A classificação é ilustrativa: na prática, só um teste confirma.",
    costs: ["Custo baixo", "Custo alto"],
    effects: ["Eficácia alta", "Eficácia baixa"],
    quadrants: [
      ["Comece por aqui: muito resultado por pouco dinheiro.", "Vale para barreiras reais, com público bem escolhido."],
      ["Barato, mas não se engane: fazer algo não é o mesmo que resolver.", "Evite: consome o orçamento e muda pouco."]
    ],
    items: [
      { id: "sms", short: "SMS", label: "SMS na véspera, com botão para remarcar", cost: 0, effect: 0, explanation: "Combate o esquecimento na hora certa e tira o atrito de remarcar. Custa centavos por pessoa." },
      { id: "cartaz", short: "Cartaz", label: "Cartaz “Não falte!” no corredor do posto", cost: 0, effect: 1, explanation: "Quem lê o cartaz é justamente quem compareceu. É barato, mas não alcança quem falta." },
      { id: "transporte", short: "Transporte", label: "Transporte gratuito para quem mora longe", cost: 1, effect: 0, explanation: "Para quem não tem como chegar, nenhum lembrete resolve. É caro, mas remove uma barreira real." },
      { id: "tv", short: "TV", label: "Campanha de TV sobre a importância da saúde", cost: 1, effect: 1, explanation: "As pessoas já sabem que consulta é importante. O problema é lembrar, chegar e conseguir remarcar." }
    ]
  },
  {
    id: "m3-mat-final",
    type: "impact",
    title: "Matriz de impacto: custo × eficácia",
    theme: "Desafio Final",
    concept: "Toque nas letras para comparar",
    costs: ["Custo baixo", "Custo médio", "Custo alto"],
    effects: ["Eficácia alta", "Eficácia média", "Eficácia baixa"],
    items: [] // preenchida com as opções de cada decisão (data/cases.js)
  }
];

export function getMatrixById(id) {
  return matrices.find((m) => m.id === id) || null;
}
