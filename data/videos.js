// data/videos.js
// Vídeos curtos por módulo. Critérios desta trilha:
//   • até 10 minutos;
//   • em português, ou com legenda em português feita pelo canal (não só a automática).
// Para trocar um vídeo, substitua o `youtubeId` (veja o README).

export const videosByModule = {
  modulo0: [
    {
      id: "m0-vid-1",
      title: "O que é Economia Comportamental?",
      channel: "Minutos Psíquicos",
      youtubeId: "SBV7FYx_5L4",
      duration: "5 min",
      language: "PT-BR",
      summary: "Uma animação curta para apresentar a área e a ideia de que nem sempre decidimos como calculadoras."
    },
    {
      id: "m0-vid-2",
      title: "O que é Sistema 1 e Sistema 2?",
      channel: "Rodolfo Araujo",
      youtubeId: "XNU0JY5XPlo",
      duration: "4 min",
      language: "PT-BR",
      summary: "Os dois modos de pensar descritos por Daniel Kahneman: o rápido e intuitivo e o lento e analítico."
    }
  ],

  modulo1: [
    {
      id: "m1-vid-1",
      title: "Entendendo o efeito chamariz",
      channel: "Canal Pergunta Certa",
      youtubeId: "lEAlyxm3CPg",
      duration: "3 min",
      language: "PT-BR",
      summary: "Como uma opção a mais no cardápio pode mudar a escolha entre as outras duas."
    },
    {
      id: "m1-vid-2",
      title: "Aversão à perda",
      channel: "Vera Rita de Mello Ferreira",
      youtubeId: "gyRW2t4E6iQ",
      duration: "3 min",
      language: "PT-BR",
      summary: "Uma pesquisadora brasileira de Psicologia Econômica comenta por que perder pesa tanto."
    }
  ],

  modulo2: [
    {
      id: "m2-vid-1",
      title: "Efeito framing (enquadramento)",
      channel: "Economia Comportamental",
      youtubeId: "LqX-4940L2Y",
      duration: "5 min",
      language: "PT-BR",
      summary: "Por que a forma de apresentar uma informação muda a decisão, mesmo quando os números são iguais."
    },
    {
      id: "m2-vid-2",
      title: "Procrastinação",
      channel: "Minutos Psíquicos",
      youtubeId: "Mivz8Qh-DwI",
      duration: "5 min",
      language: "PT-BR",
      summary: "O conflito entre o agora e o depois, em animação. Complementa a simulação “Hoje vs. Futuro”."
    },
    {
      id: "m2-vid-3",
      title: "Como evitar a falácia do custo afundado",
      channel: "TEDx Talks (Florian Aigner)",
      youtubeId: "hdHomRH59zc",
      duration: "3 min",
      language: "EN (com legendas em português)",
      subtitles: true, // abre com a legenda em português ligada
      summary: "Uma fala bem curta sobre por que insistimos no que já deu errado e como tomar decisões melhores."
    }
  ],

  modulo3: [
    {
      id: "m3-vid-1",
      title: "O que é e para que serve um nudge?",
      channel: "Economia Comportamental",
      youtubeId: "tYhcmDpdAu8",
      duration: "3 min",
      language: "PT-BR",
      summary: "A ideia de “empurrãozinho” e onde ela é usada."
    },
    {
      id: "m3-vid-2",
      title: "Nudge vs. Sludge: quem vencerá?",
      channel: "Vera Rita de Mello Ferreira",
      youtubeId: "IaaTUPK0OgQ",
      duration: "10 min",
      language: "PT-BR",
      summary: "A diferença entre facilitar boas escolhas e criar obstáculos que atrapalham as pessoas."
    }
  ]
};

/**
 * Retorna a URL pronta para uso no atributo `src` de um <iframe>.
 * hl e cc_lang_pref pedem interface e legendas em português;
 * subtitles: true (vídeos em outro idioma) já abre com a legenda ligada.
 */
export function getEmbedUrl(youtubeId, { subtitles = false } = {}) {
  return `https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1&hl=pt-BR&cc_lang_pref=pt-BR${subtitles ? "&cc_load_policy=1" : ""}`;
}
