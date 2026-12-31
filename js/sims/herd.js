// js/sims/herd.js — Módulo 1: dois restaurantes (prova social e cascata).

import { h, simHeader, put, add } from "../ui/dom.js";
import { restart, insight, progressText, reveal } from "./helpers.js";

export function mount(el, { config, store, complete }) {
  const body = h("div", { class: "sim-body" });
  add(el, simHeader("🍽️", config.title, config.story), body);
  let picks = [];
  const place = (side, n, onClick) =>
    h("button", { type: "button", class: "choice-card", onClick },
      h("span", { class: "choice-icon", "aria-hidden": "true" }, config[side].icon),
      h("strong", null, config[side].name),
      h("span", { class: "queue", "aria-hidden": "true" }, "🧍".repeat(n)),
      h("span", { class: "muted" }, n === 0 ? "Ninguém esperando" : n === 1 ? "1 pessoa esperando" : `${n} pessoas esperando`)
    );

  function round() {
    const r = config.rounds[picks.length];
    const pick = (side) => { picks.push(side); picks.length < config.rounds.length ? round() : finish(); reveal(body); };
    put(body,
      progressText(picks.length + 1, config.rounds.length),
      h("p", { class: "sim-prompt" }, `${r.text} Onde você entra?`),
      h("div", { class: "choice-grid choice-grid--2" }, place("a", r.a, () => pick("a")), place("b", r.b, () => pick("b")))
    );
  }

  function finish() {
    const switched = picks[0] === "a" && picks.includes("b");
    const steady = picks.every((p) => p === "a");
    if (steady) store.unlockAchievement("voz-propria");
    put(body,
      h("div", { class: "scoreboard" }, picks.map((p, i) => h("div", null, h("small", null, `Dia ${i + 1}`), h("strong", null, `${config[p].icon} ${config[p].name}`)))),
      h("div", { class: "result-banner" },
        h("p", { class: "result-big" }, switched ? "A fila venceu a dica do colega" : steady ? "Você ficou com a informação que tinha" : "Você seguiu o próprio caminho"),
        h("p", { html: config.reveal })
      ),
      insight(config.insight),
      restart(() => { picks = []; round(); })
    );
    complete({ picks });
  }

  round();
}
