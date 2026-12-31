// data/achievements.js
// Medalhas, níveis e regras de pontuação.

export const points = {
  step: 10, // concluir uma etapa
  quizCorrect: 10, // acertar uma pergunta na primeira tentativa
  sim: 20, // concluir uma simulação ou matriz pela primeira vez
  achievement: 25 // bônus por medalha
};

export const achievements = [
  { id: "primeiro-passo", icon: "👣", title: "Primeiro Passo", description: "Concluiu a primeira etapa da trilha." },
  { id: "modulo0", icon: "🧠", title: "Curiosidade Despertada", description: "Concluiu o Módulo 0." },
  { id: "modulo1", icon: "🎣", title: "De Olho nas Armadilhas", description: "Concluiu o Módulo 1." },
  { id: "modulo2", icon: "🖼️", title: "Lê o Contexto", description: "Concluiu o Módulo 2." },
  { id: "modulo3", icon: "🏛️", title: "Decide no Mundo Real", description: "Concluiu o Módulo 3." },
  { id: "quiz-perfeito", icon: "🎯", title: "Quiz Perfeito", description: "Acertou todas as perguntas de um quiz de primeira." },
  { id: "sistema-2", icon: "🐢", title: "Sistema 2 Ligado", description: "Resistiu às duas pegadinhas da abertura." },
  { id: "cacador-de-iscas", icon: "🍿", title: "Caçador de Iscas", description: "Descobriu o papel da opção chamariz na bilheteria." },
  { id: "voz-propria", icon: "🧭", title: "Voz Própria", description: "Manteve a sua informação mesmo diante da fila." },
  { id: "olho-na-moldura", icon: "🔍", title: "Olho na Moldura", description: "Deu a mesma nota à mesma informação nos três pares do simulador." },
  { id: "detetive-de-vieses", icon: "🕵️", title: "Detetive de Vieses", description: "Diagnosticou os quatro vieses do estudo de caso." },
  { id: "advogado-do-diabo", icon: "😈", title: "Advogado do Diabo", description: "Buscou ao menos duas provas capazes de contrariar a hipótese na sala de crise." },
  { id: "sobreviveu-ao-sludge", icon: "🌀", title: "Sobreviveu ao Labirinto", description: "Conseguiu cancelar a assinatura até o fim." },
  { id: "arquiteto-etico", icon: "⚖️", title: "Arquiteto Ético", description: "Recebeu o perfil Arquiteto Ético no Desafio Final." },
  { id: "arquiteto-de-escolhas", icon: "👑", title: "Arquiteto de Escolhas", description: "Concluiu a trilha inteira." }
];

// Níveis por pontuação (ordem crescente).
export const ranks = [
  { min: 0, title: "Curioso" },
  { min: 150, title: "Observador" },
  { min: 400, title: "Analista de Vieses" },
  { min: 750, title: "Arquiteto de Escolhas" }
];

export function getAchievement(id) {
  return achievements.find((a) => a.id === id) || null;
}
