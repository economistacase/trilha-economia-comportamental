// js/sims/lossCoin.js — Módulo 1: cara ou coroa (aversão à perda).

import { h, simHeader, put, add } from "../ui/dom.js";
import { button, restart, insight, bar, reveal } from "./helpers.js";

export function mount(el, { config, complete }) {
  const body = h("div", { class: "sim-body" });
  add(el, simHeader("💰", config.title, config.story), body);
  let k = 0;

  function offer() {
    const win = config.offers[k];
    put(body,
      h("div", { class: "reveal-row" },
        h("div", { class: "reveal-card reveal-card--a" }, h("small", null, "Cara (50%)"), h("strong", null, `Ganha R$ ${win}`)),
        h("div", { class: "reveal-vs" }, "ou"),
        h("div", { class: "reveal-card reveal-card--b" }, h("small", null, "Coroa (50%)"), h("strong", null, `Perde R$ ${config.loss}`))
      ),
      h("p", { class: "sim-prompt" }, "Você joga?"),
      h("div", { class: "btn-row" },
        button("Topo jogar", () => finish(win)),
        button("Não topo", () => { k++; k < config.offers.length ? offer() : finish(null); reveal(body); }, "secondary"))
    );
  }

  function finish(win) {
    const max = config.offers[config.offers.length - 1];
    const ratio = win ? win / config.loss : null;
    const label = win ? `${ratio.toLocaleString("pt-BR")}×` : `mais de ${max / config.loss}×`;
    put(body,
      h("div", { class: "result-banner" },
        h("p", { class: "result-big" }, win ? `Você topou quando o prêmio chegou a R$ ${win}` : `Nem R$ ${max} convenceram você`),
        h("p", null, !win
          ? `Você só arriscaria R$ ${config.loss} por um prêmio mais de ${max / config.loss} vezes maior, ou prefere não apostar. Tudo bem!`
          : ratio === 1
            ? "Você aceitou ganho e perda iguais: nesta aposta, não mostrou aversão à perda."
            : `Para arriscar R$ ${config.loss}, você precisou de um prêmio de ${label} a perda.`)
      ),
      h("div", { class: "crowd" },
        bar("Você", (ratio || 4.5) / 4.5, win ? label : ">4×", "a"),
        bar("Pessoa típica (cerca de 2×)", 2 / 4.5, "2×", "b")
      ),
      insight(config.insight),
      h("p", { class: "small muted" }, config.note),
      restart(() => { k = 0; offer(); })
    );
    complete({ acceptedAt: win });
    reveal(body);
  }

  offer();
}
