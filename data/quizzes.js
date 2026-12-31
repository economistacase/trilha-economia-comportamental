// data/quizzes.js
// Cada alternativa tem o próprio feedback. A posição da resposta certa varia de propósito.

export const quizzesByModule = {
  modulo0: [
    {
      id: "m0-q1",
      context: "Conceito fundamental",
      question: "Qual é a principal diferença entre a visão econômica tradicional e a Economia Comportamental?",
      correctId: "b",
      options: [
        { id: "a", text: "A Economia Comportamental estuda só compras e ignora políticas públicas.", feedback: "Pelo contrário: ela é muito usada em saúde, previdência, trânsito, impostos, justiça e finanças." },
        { id: "b", text: "A Economia Comportamental reconhece que usamos atalhos mentais e somos influenciados por emoções e contexto.", feedback: "Em vez de supor uma pessoa perfeitamente racional, ela estuda como decidimos de verdade." },
        { id: "c", text: "A Economia Comportamental afirma que as pessoas decidem de forma completamente aleatória.", feedback: "Nossos erros não são aleatórios. Eles seguem padrões previsíveis, os vieses, e por isso podem ser estudados." }
      ]
    },
    {
      id: "m0-q2",
      context: "Sistema 1 vs. Sistema 2",
      question: "Você dirige pelo caminho de todos os dias e chega sem nem lembrar dos sinais por onde passou. Que modo de pensar estava no comando?",
      correctId: "c",
      options: [
        { id: "a", text: "O Sistema 2: lento, analítico e consciente.", feedback: "O Sistema 2 entra em ação para estacionar numa vaga apertada ou fazer uma conta difícil, tarefas que exigem foco." },
        { id: "b", text: "Nenhum dos dois; foi apenas falha de memória.", feedback: "É o funcionamento normal da mente: deixar rotinas no automático libera atenção para outras coisas." },
        { id: "c", text: "O Sistema 1: rápido, automático e de baixo esforço.", feedback: "Ele economiza energia em tarefas rotineiras, mas é mais vulnerável a pegadinhas." }
      ]
    },
    {
      id: "m0-q3",
      context: "Atalhos mentais (heurísticas)",
      question: "Por que usamos atalhos mentais se às vezes eles nos levam ao erro?",
      correctId: "a",
      options: [
        { id: "a", text: "Porque analisar tudo do zero em cada decisão esgotaria nosso tempo e energia.", feedback: "Heurísticas são ferramentas de eficiência: funcionam bem na maioria dos casos, ao custo de alguns deslizes previsíveis." },
        { id: "b", text: "Porque quem usa atalhos não aprendeu matemática básica.", feedback: "Até especialistas em estatística caem em vieses, sobretudo com pressa ou cansaço." },
        { id: "c", text: "Porque os atalhos sempre produzem a resposta correta.", feedback: "Eles acertam muito, mas falham em situações específicas. É aí que surgem os vieses." }
      ]
    }
  ],

  modulo1: [
    {
      id: "m1-q1",
      context: "Comércio · Efeito chamariz",
      question: "Um cinema vende pipoca Pequena por R$ 15 e Grande por R$ 28. Depois cria a Média por R$ 26, e as vendas da Grande disparam. O que explica isso?",
      correctId: "c",
      options: [
        { id: "a", text: "As pessoas passaram a sentir mais fome no cinema.", feedback: "A fome não mudou. O que mudou foi o ponto de comparação no cardápio." },
        { id: "b", text: "O preço da pipoca Pequena ficou alto demais.", feedback: "O preço da Pequena nem mudou. O truque está na comparação entre a Média (R$ 26) e a Grande (R$ 28)." },
        { id: "c", text: "A Média serviu de isca e fez a Grande parecer uma pechincha por R$ 2 a mais.", feedback: "O chamariz é uma opção parecida, porém pior, que empurra a escolha para a alternativa que o vendedor prefere." }
      ]
    },
    {
      id: "m1-q2",
      context: "Consumo · Ancoragem",
      question: "Uma etiqueta mostra “de R$ 500 por R$ 299”. Qual é o papel do número R$ 500?",
      correctId: "a",
      options: [
        { id: "a", text: "Servir de âncora: o primeiro número vira referência e faz R$ 299 parecer barato.", feedback: "Uma boa defesa é perguntar: “quanto eu pagaria se não tivesse visto o preço antigo?”" },
        { id: "b", text: "Provar que o produto vale R$ 500.", feedback: "O preço “de” é só uma informação do vendedor. Ele pode nem ter sido praticado antes." },
        { id: "c", text: "Nenhum: ninguém presta atenção ao preço riscado.", feedback: "Mesmo números claramente irrelevantes, como os de uma roda da sorte, influenciam estimativas." }
      ]
    },
    {
      id: "m1-q3",
      context: "Esportes · Aversão à perda",
      question: "Um time faz 1 a 0 cedo, e o técnico recua a equipe inteira “para não perder” a vantagem, mesmo dominando o jogo. Que viés ajuda a explicar essa decisão?",
      correctId: "b",
      options: [
        { id: "a", text: "Efeito manada: ele copiou o que a torcida gritou.", feedback: "Aqui o motor principal não é seguir os outros, e sim o medo de abrir mão do que já foi conquistado." },
        { id: "b", text: "Aversão à perda: o medo de perder o que já temos pesa mais do que a chance de ampliar o ganho.", feedback: "Em média, perdas pesam cerca de duas vezes mais do que ganhos iguais. Recuar pode ser uma boa tática; vira viés quando é o medo que decide." },
        { id: "c", text: "Ancoragem: ele se prendeu a um número qualquer.", feedback: "Ancoragem envolve ficar preso a um primeiro número apresentado, como um preço “de R$ 500 por R$ 299”." }
      ]
    },
    {
      id: "m1-q4",
      context: "Cotidiano · Prova social",
      question: "Numa cidade desconhecida há dois restaurantes lado a lado: um vazio e outro com fila. A maioria entra na fila. Por quê?",
      correctId: "b",
      options: [
        { id: "a", text: "Porque o restaurante com fila é garantidamente mais barato.", feedback: "A fila não informa o preço. Ela só parece reduzir a incerteza sobre a qualidade." },
        { id: "b", text: "Por prova social: sem informação suficiente, usamos a escolha da maioria como atalho.", feedback: "O atalho economiza tempo, mas também alimenta modismos e bolhas, porque a fila pode ter começado por acaso." },
        { id: "c", text: "Porque as pessoas gostam de esperar em pé antes de comer.", feedback: "Quase ninguém gosta de fila. Ela é interpretada como um sinal de qualidade." }
      ]
    }
  ],

  modulo2: [
    {
      id: "m2-q1",
      context: "Saúde e mídia · Enquadramento",
      question: "O mesmo tratamento é descrito ao Grupo A como “90% sobrevivem” e ao Grupo B como “10% morrem”. O que costuma acontecer?",
      correctId: "a",
      options: [
        { id: "a", text: "O Grupo A tende a aceitar mais, porque o enquadramento positivo assusta menos.", feedback: "Isso é o efeito enquadramento: o modo de dizer influencia a decisão, mesmo com números idênticos. Acontece até com médicos." },
        { id: "b", text: "Os dois grupos reagem igual, pois a matemática é a mesma.", feedback: "Essa seria a previsão clássica. Na prática, a embalagem da informação costuma mudar a aceitação." },
        { id: "c", text: "O Grupo B aceita mais, por achar a frase mais sincera.", feedback: "Destacar a perda tende a acionar a aversão à perda e a aumentar a rejeição." }
      ]
    },
    {
      id: "m2-q2",
      context: "Finanças pessoais · Viés do presente",
      question: "Por que tanta gente promete poupar e ir à academia “no mês que vem”, mas, quando o dia chega, adia de novo?",
      correctId: "c",
      options: [
        { id: "a", text: "Porque não sabe que poupar e se exercitar faz bem.", feedback: "Quase todo mundo sabe. O conflito não é de conhecimento, e sim entre o agora e o depois." },
        { id: "b", text: "Por causa da falácia do custo afundado.", feedback: "O custo afundado olha para o passado, para o que já foi gasto. Aqui o conflito é entre presente e futuro." },
        { id: "c", text: "Pelo viés do presente: o que acontece hoje pesa mais do que um benefício maior lá na frente.", feedback: "O esforço é imediato e a recompensa parece distante. Quando o “mês que vem” vira “hoje”, a conta muda." }
      ]
    },
    {
      id: "m2-q3",
      context: "Consumo · Custo afundado",
      question: "O filme é péssimo, mas você fica até o final “para não perder o dinheiro do ingresso”. Qual é a armadilha?",
      correctId: "b",
      options: [
        { id: "a", text: "Nenhuma: ficar até o final recupera o valor do ingresso.", feedback: "O dinheiro já foi gasto e não volta, quer você fique, quer você saia." },
        { id: "b", text: "Custo afundado: além do dinheiro que não volta, você ainda gasta o seu tempo.", feedback: "Boas decisões olham para custos e benefícios daqui para frente e deixam de lado o que é irrecuperável." },
        { id: "c", text: "Efeito enquadramento: o filme foi mal anunciado.", feedback: "O erro não vem do anúncio, e sim de deixar um gasto passado mandar na decisão." }
      ]
    },
    {
      id: "m2-q4",
      context: "Finanças pessoais · Contabilidade mental",
      question: "Uma pessoa gasta sem pensar os R$ 300 que ganhou num sorteio, mas jamais tiraria R$ 300 do salário para a mesma compra. O que está acontecendo?",
      correctId: "a",
      options: [
        { id: "a", text: "Contabilidade mental: ela separa o dinheiro em “caixinhas” com regras diferentes.", feedback: "R$ 300 compram as mesmas coisas, venham de onde vierem. As caixinhas ajudam a organizar o orçamento, mas podem nos enganar." },
        { id: "b", text: "Decisão racional: dinheiro de sorteio vale menos.", feedback: "O valor é idêntico. O que muda é o rótulo que damos a ele." },
        { id: "c", text: "Efeito manada: ela gasta porque os outros gastam.", feedback: "Não há influência de outras pessoas no caso. A diferença está na origem do dinheiro." }
      ]
    }
  ],

  modulo3: [
    {
      id: "m3-q1",
      context: "Políticas públicas · Opção padrão",
      question: "Em alguns países vale o consentimento presumido: a pessoa é considerada doadora de órgãos, a menos que registre que não quer. O que caracteriza essa política?",
      correctId: "c",
      options: [
        { id: "a", text: "Uma proibição que retira a liberdade de escolha.", feedback: "A pessoa pode registrar a recusa. O que muda é o que acontece quando ela não faz nada." },
        { id: "b", text: "Um sludge, isto é, uma fricção criada para atrapalhar.", feedback: "Sludge seria dificultar de propósito o registro da recusa. Se sair for fácil, não é o caso." },
        { id: "c", text: "Uma mudança na opção padrão, que aproveita a nossa tendência a deixar as coisas como estão.", feedback: "O padrão aumenta muito o número de registros. Mas transplantes dependem também de hospitais, logística e, em geral, da conversa com a família." }
      ]
    },
    {
      id: "m3-q2",
      context: "Justiça e geopolítica · Viés de confirmação",
      question: "Numa crise ou num julgamento, por que líderes e jurados às vezes desprezam provas sólidas contra a sua opinião inicial?",
      correctId: "a",
      options: [
        { id: "a", text: "Pelo viés de confirmação: buscamos e valorizamos o que confirma aquilo em que já acreditamos.", feedback: "Por isso ajudam mecanismos como a revisão por outras pessoas e o “advogado do diabo”." },
        { id: "b", text: "Pelo efeito chamariz.", feedback: "O chamariz é a inclusão de uma opção isca numa comparação." },
        { id: "c", text: "Porque nunca têm acesso às informações.", feedback: "Mesmo com acesso total aos fatos, o viés filtra a forma de interpretá-los." }
      ]
    },
    {
      id: "m3-q3",
      context: "Serviços · Nudge vs. sludge",
      question: "Um streaming permite assinar com 1 clique, mas só cancela por telefone, em horário comercial. Como se chama essa prática?",
      correctId: "b",
      options: [
        { id: "a", text: "Nudge de fidelização.", feedback: "Um nudge ético ajuda a pessoa a fazer o que é melhor para ela. Não a prende pelo cansaço." },
        { id: "b", text: "Sludge: uso de atrito para dificultar uma escolha que não interessa à empresa.", feedback: "O sludge cria obstáculos e se aproveita da nossa tendência a adiar." },
        { id: "c", text: "Contabilidade mental.", feedback: "Contabilidade mental é separar o dinheiro em “caixinhas” na cabeça." }
      ]
    },
    {
      id: "m3-q4",
      context: "Decisões em grupo · Excesso de confiança",
      question: "Uma equipe está muito confiante num projeto, e ninguém levanta problemas. Qual atitude mais ajuda antes de bater o martelo?",
      correctId: "c",
      options: [
        { id: "a", text: "Aproveitar a harmonia e decidir logo.", feedback: "Unanimidade rápida pode ser sinal de pensamento de grupo: as dúvidas existem, mas ninguém fala." },
        { id: "b", text: "Pedir que a pessoa mais confiante decida sozinha.", feedback: "Confiança mede o quanto a história parece coerente, não o quanto ela está certa." },
        { id: "c", text: "Fazer um pré-mortem: imaginar que o projeto fracassou e listar os motivos.", feedback: "A técnica, proposta por Gary Klein, dá permissão para discordar e traz riscos à tona enquanto ainda dá para agir." }
      ]
    }
  ]
};
