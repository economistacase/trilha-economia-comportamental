// js/sims/decoy.js — Módulo 1: bilheteria com e sem a opção isca.

import { h, simHeader, put, add } from "../ui/dom.js";
import { button, restart, insight, reveal } from "./helpers.js";

export function mount(el, { config, store, complete }) {
  const body = h("div", { class: "sim-body" });
  add(el, simHeader("🍿", config.title, config.story), body);
  let first = null;
  let tries = 0;
  const withDecoy = [config.without[0], config.decoy, config.without[1]];

  const menu = (items, onPick) =>
    h("div", { class: "choice-grid" }, items.map((o) =>
      h("button", { type: "button", class: "choice-card", onClick: () => onPick(o) },
        h("span", { class: "choice-icon", "aria-hidden": "true" }, o.icon),
        h("strong", null, o.label),
        h("span", { class: "choice-price" }, `R$ ${o.price}`),
        h("span", { class: "muted" }, o.detail)
      )));

  function round1() {
    tries = 0;
    put(body, h("p", { class: "sim-prompt" }, "Sessão de hoje. Qual pipoca você leva?"), menu(config.without, (o) => { first = o; round2(); }));
  }

  function round2() {
    put(body, h("p", { class: "sim-prompt" }, "Semana seguinte, cardápio novo. E agora?"), menu(withDecoy, ask));
    reveal(body);
  }

  function ask(second) {
    const feedback = h("div", { "aria-live": "polite" });
    put(body,
      h("div", { class: "scoreboard" },
        h("div", null, h("small", null, "Sem a Média"), h("strong", null, `${first.label} (R$ ${first.price})`)),
        h("div", null, h("small", null, "Com a Média"), h("strong", null, `${second.label} (R$ ${second.price})`))
      ),
      h("p", null, second.id === config.decoy.id
        ? "Você levou a Média. Acontece! Mas repare: por R$ 2 a mais, a Grande traz o dobro."
        : first.id !== second.id
          ? "Você mudou de ideia, embora os preços da Pequena e da Grande sejam os mesmos de antes."
          : "Você manteve a escolha. Muita gente troca a Pequena pela Grande quando a Média aparece."),
      h("p", { class: "sim-prompt" }, config.question),
      h("div", { class: "option-list" }, config.answers.map((a) =>
        h("button", { type: "button", class: "option-card", onClick: () => {
          tries++;
          if (a.ok) return study(second, a);
          put(feedback, h("div", { class: "round-result is-bad" }, h("p", null, a.feedback)));
        } }, a.label))),
      feedback
    );
    reveal(body);
  }

  function study(second, answer) {
    if (tries === 1 && !store.isSimComplete("decoy")) store.unlockAchievement("cacador-de-iscas");
    const cell = (v) => (v == null ? "não existia" : String(v));
    put(body,
      h("div", { class: "round-result is-ok" }, h("p", null, answer.feedback)),
      h("h4", { class: "sim-section-title" }, config.study.title),
      h("p", { html: config.study.text }),
      h("div", { class: "dm-scroll" }, h("table", { class: "history-table" },
        h("thead", null, h("tr", null, h("th", null, "Oferta"), h("th", null, "Sem a isca"), h("th", null, "Com a isca"))),
        h("tbody", null, config.study.rows.map((r) => h("tr", null, h("td", null, r.label), h("td", null, cell(r.without)), h("td", null, h("strong", null, cell(r.with))))))
      )),
      insight(config.insight),
      restart(round1)
    );
    complete({ first: first.id, second: second.id });
    reveal(body);
  }

  round1();
}
