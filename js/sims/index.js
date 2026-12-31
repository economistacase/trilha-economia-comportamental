// js/sims/index.js
// Registro das simulações. Cada módulo exporta `mount(el, ctx)`, onde
//   ctx = { config, store, complete(result) }
// Os módulos são carregados sob demanda.

const registry = {
  "opening-test": () => import("./openingTest.js"),
  anchoring: () => import("./anchoring.js"),
  decoy: () => import("./decoy.js"),
  "loss-coin": () => import("./lossCoin.js"),
  herd: () => import("./herd.js"),
  framing: () => import("./framing.js"),
  "present-bias": () => import("./presentBias.js"),
  "sunk-cost": () => import("./sunkCost.js"),
  "choice-redesign": () => import("./choiceRedesign.js"),
  "crisis-room": () => import("./crisisRoom.js"),
  "sludge-maze": () => import("./sludgeMaze.js"),
  "final-challenge": () => import("./finalChallenge.js")
};

export async function loadSim(id) {
  const loader = registry[id];
  if (!loader) throw new Error(`Simulação desconhecida: ${id}`);
  return loader();
}
