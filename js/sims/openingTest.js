// js/sims/openingTest.js — Módulo 0: duas pegadinhas de intuição.

import { h, simHeader, put, add } from "../ui/dom.js";
import { button, restart, insight, progressText, reveal } from "./helpers.js";

export function mount(el, { config, store, complete }) {
  const body = h("div", { class: "sim-body" });
  add(el, simHeader("⚡", config.title, config.story), body);
  let step = 0;
  let answers = [];

  function ask() {
    const q = config.questions[step];
    put(body,
      progressText(step + 1, config.questions.length),
      h("p", { class: "sim-prompt", html: q.text, style: { fontWeight: "500" } }),
      h("div", { class: "choice-grid" }, q.options.map((o) => h("button", { type: "button", class: "choice-card", onClick: () => answer(q, o) }, h("strong", null, o.label))))
    );
  }

  function answer(q, o) {
    const ok = o.id === q.correctId;
    answers.push(ok);
    step++;
    const last = step === config.questions.length;
    put(body,
      h("div", { class: `round-result ${ok ? "is-ok" : "is-bad"}` },
        h("p", { class: "result-big" }, ok ? `✅ ${o.label}: certo!` : o.id === q.intuitiveId ? `🎣 ${o.label}: a resposta que quase todo mundo pensa primeiro` : `❌ ${o.label}: não é bem isso`),
        h("p", { html: q.explanation })
      ),
      h("div", { class: "btn-row" }, button(last ? "Ver o que isso revela" : "Próxima pegadinha →", last ? finish : next))
    );
    reveal(body);
  }

  const next = () => { ask(); reveal(body); };

  function finish() {
    const hits = answers.filter(Boolean).length;
    if (hits === config.questions.length && !store.isSimComplete("opening-test")) store.unlockAchievement("sistema-2");
    put(body,
      h("div", { class: "result-banner" }, h("p", { class: "result-big" }, `Você resistiu a ${hits} de ${config.questions.length} pegadinhas`), h("p", null, hits === config.questions.length ? "Boa! Você desconfiou da primeira resposta." : "Você está em ótima companhia: errar aqui é a regra, não a exceção.")),
      insight(config.insight),
      restart(() => { step = 0; answers = []; ask(); }, "Refazer")
    );
    complete({ hits });
    reveal(body);
  }

  ask();
}
