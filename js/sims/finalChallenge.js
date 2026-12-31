// js/sims/finalChallenge.js — Módulo 3: Desafio Final (3 decisões encadeadas → Perfil de Decisor).

import { h, simHeader, put, add } from "../ui/dom.js";
import { getCaseById } from "../../data/cases.js";
import { getMatrixById } from "../../data/matrices.js";
import { createDecisionMatrix } from "../ui/decisionMatrix.js";
import { computeOutcome, computeProfile } from "../core/choiceArchitect.js";
import { reveal } from "./helpers.js";

const LETTERS = "ABC";

export function mount(el, { config, store, complete }) {
  const data = getCaseById(config.caseId);
  const body = h("div", { class: "sim-body" });
  add(el, simHeader("🏛️", data.title, data.intro), body);
  let picks = [];

  const optionOf = (i) => data.decisions[i].options.find((o) => o.id === picks[i]);

  const board = (s) =>
    h("div", { class: "scoreboard" },
      h("div", null, h("small", null, "IPTU em dia"), h("strong", null, `${s.paid}%`)),
      h("div", null, h("small", null, "Orçamento restante"), h("strong", { class: s.budget < 0 ? "tag-bad" : "" }, `R$ ${s.budget} mil`)),
      h("div", null, h("small", null, "Confiança da população"), h("strong", { class: s.trust < 45 ? "tag-bad" : "" }, `${s.trust}/100`))
    );

  function lastOutcome() {
    if (!picks.length) return null;
    const i = picks.length - 1;
    const { notes } = computeOutcome(data, picks);
    const bonus = notes.find((n) => n.decision === i)?.bonus;
    return h("div", { class: "round-result", role: "status" },
      h("p", null, optionOf(i).outcome),
      bonus && h("p", null, h("strong", null, bonus > 0 ? `🔗 As decisões se reforçaram: +${bonus} pontos.` : `🔗 Uma decisão anterior atrapalhou esta: ${bonus} pontos.`)));
  }

  function decision() {
    const i = picks.length;
    const d = data.decisions[i];
    const matrix = { ...getMatrixById(data.matrixId), items: d.options.map((o, k) => ({ id: o.id, short: LETTERS[k], label: o.label, cost: o.cost, effect: o.effect, explanation: `${o.why} Preço: R$ ${o.price} mil.` })) };
    put(body,
      h("ol", { class: "stepper" }, data.decisions.map((x, k) => h("li", { class: k < i ? "is-done" : k === i ? "is-current" : "" }, h("span", null, k + 1), x.title.replace(/^\d+\.\s*/, "")))),
      board(computeOutcome(data, picks)),
      lastOutcome(),
      h("h4", { class: "sim-section-title" }, d.title),
      h("p", { style: { margin: "0" } }, d.story, i > 0 && d.storyAfter?.[picks[i - 1]] ? ` ${d.storyAfter[picks[i - 1]]}` : ""),
      createDecisionMatrix(matrix, { mode: "explore" }).el,
      h("p", { class: "sim-prompt" }, d.question),
      h("div", { class: "option-list" }, d.options.map((o, k) =>
        h("button", { type: "button", class: "option-card", onClick: () => {
          picks.push(o.id);
          picks.length < data.decisions.length ? decision() : finish();
          reveal(body);
          body.scrollIntoView({ behavior: "smooth", block: "start" });
        } }, `${LETTERS[k]}) ${o.label}`)))
    );
  }

  function finish() {
    const s = computeOutcome(data, picks);
    const profile = computeProfile(data.profiles, s.dims);
    if (profile.id === "arquiteto-etico") store.unlockAchievement("arquiteto-etico");
    complete({ profileId: profile.id, profileTitle: profile.title, picks: [...picks] });
    showResult(profile, s);
  }

  function showResult(profile, s, note) {
    const maxAbs = Math.max(4, ...Object.values(s.dims).map(Math.abs));
    put(body,
      note || lastOutcome(),
      board(s),
      h("p", null, `A cidade saiu de ${data.baseline}% para `, h("strong", null, `${s.paid}% de pagamentos em dia`), ".",
        s.budget < 0 ? " O orçamento estourou, e a conta ficou para o ano que vem." : "",
        s.trust < 45 ? " Mas a confiança caiu: a próxima campanha vai começar em desvantagem." : ""),
      h("div", { class: "profile-card" },
        h("span", { class: "profile-icon", "aria-hidden": "true" }, profile.icon),
        h("div", null,
          h("small", null, "Seu Perfil de Decisor"),
          h("h3", null, profile.title),
          h("p", null, profile.description),
          h("p", { class: "profile-tip" }, "💡 ", profile.tip))),
      h("div", { class: "dims" }, Object.entries(data.dimensions).map(([k, meta]) =>
        h("div", { class: "dim-row" },
          h("span", { class: "dim-label" }, meta.label),
          h("div", { class: "dim-track" }, h("i", { class: s.dims[k] < 0 ? "is-neg" : "", style: { width: `${(Math.abs(s.dims[k]) / maxAbs) * 50}%`, background: meta.color } })),
          h("strong", { class: "dim-val" }, String(s.dims[k]))))),
      h("h4", { class: "sim-section-title" }, "Suas três decisões"),
      h("ul", { style: { margin: "0", paddingLeft: "1.2rem" } }, picks.map((_, i) => h("li", null, h("strong", null, optionOf(i).label), " ", optionOf(i).why))),
      h("p", { class: "small muted" }, "O perfil descreve as escolhas desta partida, não a sua personalidade."),
      h("div", { class: "btn-row" }, h("button", { type: "button", class: "btn btn--ghost", onClick: () => { picks = []; decision(); reveal(body); } }, "Refazer o desafio"))
    );
  }

  const previous = store.getSim("final-challenge")?.result;
  const prevProfile = previous && data.profiles.find((p) => p.id === previous.profileId);
  if (prevProfile && previous.picks?.length === data.decisions.length) {
    picks = [...previous.picks];
    showResult(prevProfile, computeOutcome(data, picks), h("p", { class: "muted" }, "Este é o resultado da sua última tentativa."));
  } else decision();
}
