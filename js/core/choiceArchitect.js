// js/core/choiceArchitect.js — cálculos do Desafio Final. Funções puras, sem interface.

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

/** Escolhe o perfil com maior soma ponderada das dimensões. */
export function computeProfile(profiles, dims) {
  let best = null;
  let bestScore = -Infinity;
  for (const p of profiles) {
    const score = Object.entries(p.weights).reduce((s, [k, w]) => s + w * (dims[k] || 0), 0);
    if (score > bestScore) {
      bestScore = score;
      best = p;
    }
  }
  return best;
}

/** Soma os efeitos das escolhas já feitas. `picks` = ids das opções, na ordem das decisões. */
export function computeOutcome(data, picks) {
  const state = { paid: data.baseline, budget: data.budget, trust: data.trustStart, dims: Object.fromEntries(Object.keys(data.dimensions).map((k) => [k, 0])), notes: [] };
  picks.forEach((id, i) => {
    const o = data.decisions[i].options.find((x) => x.id === id);
    const bonus = Object.entries(o.bonus || {}).reduce((s, [prev, v]) => s + (picks.slice(0, i).includes(prev) ? v : 0), 0);
    if (bonus) state.notes.push({ decision: i, bonus });
    state.paid += o.gain + bonus;
    state.budget -= o.price;
    state.trust += o.trust;
    for (const [k, v] of Object.entries(o.scores)) state.dims[k] += v;
  });
  state.paid = clamp(state.paid, 0, 100);
  state.trust = clamp(state.trust, 0, 100);
  return state;
}
