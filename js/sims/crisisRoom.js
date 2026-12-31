// js/sims/crisisRoom.js — Módulo 3: sala de crise (viés de confirmação e excesso de confiança).

import { h, simHeader, put, add, fill } from "../ui/dom.js";
import { button, restart, insight, reveal } from "./helpers.js";

export function mount(el, { config, store, complete }) {
  const body = h("div", { class: "sim-body" });
  add(el, simHeader("🛰️", config.title, config.story), body);
  let before;
  let picks;

  function confidence(start, onDone) {
    const out = h("output", null, `${start}%`);
    const range = h("input", { type: "range", min: "0", max: "100", step: "5", value: String(start), "aria-label": config.confidenceQuestion, onInput: () => { out.textContent = `${range.value}%`; } });
    return [h("p", { class: "sim-prompt" }, config.confidenceQuestion), h("div", { class: "slider" }, out, range), h("div", { class: "btn-row" }, button("Confirmar", () => { onDone(Number(range.value)); reveal(body); }))];
  }

  function begin() {
    picks = new Set();
    put(body, confidence(50, (v) => { before = v; choose(); }));
  }

  function choose() {
    const go = button("Ler os relatórios", () => { read(); reveal(body); });
    go.disabled = true;
    const count = h("p", { class: "small muted", "aria-live": "polite" }, `0 de ${config.maxPicks} escolhidos`);
    const cards = config.evidence.map((e) => {
      const c = h("button", { type: "button", class: "choice-card choice-card--compact", "aria-pressed": "false", onClick: () => {
        if (picks.has(e.id)) picks.delete(e.id);
        else if (picks.size < config.maxPicks) picks.add(e.id);
        else { count.textContent = `Você já escolheu ${config.maxPicks}. Toque num deles para trocar.`; return; }
        c.classList.toggle("is-picked", picks.has(e.id));
        c.setAttribute("aria-pressed", String(picks.has(e.id)));
        count.textContent = `${picks.size} de ${config.maxPicks} escolhidos`;
        go.disabled = picks.size !== config.maxPicks;
      } }, h("span", { class: "choice-icon", "aria-hidden": "true" }, e.icon), h("strong", null, e.label));
      return c;
    });
    put(body, h("p", { class: "sim-prompt" }, `Quais ${config.maxPicks} relatórios você pede?`), h("div", { class: "choice-grid" }, cards), count, h("div", { class: "btn-row" }, go));
  }

  function read() {
    const chosen = config.evidence.filter((e) => picks.has(e.id));
    put(body,
      chosen.map((e) => h("div", { class: "round-result" }, h("p", null, h("strong", null, `${e.icon} ${e.label}`)), h("p", null, e.finding))),
      confidence(before, finish)
    );
  }

  function finish(after) {
    const n = config.evidence.filter((e) => picks.has(e.id) && e.tests).length;
    const good = n >= 2;
    if (good) store.unlockAchievement("advogado-do-diabo");
    put(body,
      h("div", { class: "scoreboard" },
        h("div", null, h("small", null, "Sua certeza antes"), h("strong", null, `${before}%`)),
        h("div", null, h("small", null, "Sua certeza depois"), h("strong", null, `${after}%`))),
      h("div", { class: "result-banner" }, h("p", { html: config.truth })),
      h("div", { class: `round-result ${good ? "is-ok" : "is-bad"}` }, h("p", { html: fill(good ? config.good : config.bad, { n }) })),
      h("h4", { class: "sim-section-title" }, "Os seis relatórios"),
      h("div", { class: "dm-scroll" }, h("table", { class: "history-table" },
        h("thead", null, h("tr", null, h("th", null, "Relatório"), h("th", null, "O que dizia"), h("th", null, "Testa a hipótese?"))),
        h("tbody", null, config.evidence.map((e) => h("tr", { class: picks.has(e.id) ? "is-you" : "" }, h("td", null, `${e.icon} ${e.label}`), h("td", null, e.finding), h("td", null, e.tests ? "✅ Sim" : "➖ Não"))))
      )),
      insight(config.insight),
      restart(begin)
    );
    complete({ before, after, tests: n });
  }

  begin();
}
