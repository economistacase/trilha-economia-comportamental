// js/sims/presentBias.js — Módulo 2: Eu de Hoje vs. Eu do Futuro.

import { h, simHeader, put, add } from "../ui/dom.js";
import { button, restart, insight, reveal } from "./helpers.js";

export function mount(el, { config, complete }) {
  const body = h("div", { class: "sim-body" });
  add(el, simHeader("⏳", config.title, config.story), body);
  let picks = [];

  function choose() {
    const c = config.choices[picks.length];
    const pick = (v) => { picks.push(v); picks.length < config.choices.length ? choose() : result(); reveal(body); };
    put(body,
      h("p", { class: "sim-prompt" }, c.text),
      h("div", { class: "choice-grid choice-grid--2" },
        h("button", { type: "button", class: "choice-card", onClick: () => pick("small") }, h("strong", null, c.small)),
        h("button", { type: "button", class: "choice-card", onClick: () => pick("large") }, h("strong", null, c.large)))
    );
  }

  function result() {
    put(body,
      h("div", { class: "scoreboard" }, config.choices.map((c, i) => h("div", null, h("small", null, `Pergunta ${i + 1}`), h("strong", null, c[picks[i]])))),
      h("div", { class: "result-banner" }, h("p", { html: config.results[picks.join("-")] })),
      h("div", { class: "btn-row" }, button("Usar isso a meu favor →", () => { plan(); reveal(body); }))
    );
  }

  function plan() {
    const feedback = h("div", { "aria-live": "polite" });
    const cards = config.plan.options.map((o) =>
      h("button", { type: "button", class: "option-card", onClick: () => {
        const best = o.id === "aumento";
        put(feedback, h("div", { class: `round-result ${best ? "is-ok" : ""}` }, h("p", null, o.feedback)),
          !best && h("p", { class: "small muted" }, "Compare com as outras opções."),
          best && [insight(config.plan.insight), restart(() => { picks = []; choose(); }, "Refazer")]);
        if (best) complete({ pattern: picks.join("-") });
      } }, o.label));
    put(body, h("p", { class: "sim-prompt" }, config.plan.text), h("div", { class: "option-list" }, cards), feedback);
  }

  choose();
}
