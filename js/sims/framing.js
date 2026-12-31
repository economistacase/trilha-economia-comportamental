// js/sims/framing.js — Módulo 2: mesma informação, duas molduras.

import { h, simHeader, put, add } from "../ui/dom.js";
import { restart, insight, progressText, bar, reveal } from "./helpers.js";

export function mount(el, { config, store, complete }) {
  const body = h("div", { class: "sim-body" });
  add(el, simHeader("🖼️", config.title, config.story), body);
  let k = 0;
  let marks = {};
  const pairOf = (id) => config.pairs.find((p) => p.id === id);

  function ask() {
    const [id, frame] = config.order[k];
    const p = pairOf(id);
    put(body,
      progressText(k + 1, config.order.length),
      h("span", { class: "chip chip--soft" }, p.tag),
      h("p", { html: p[frame], style: { fontSize: "var(--fs-lg)" } }),
      h("p", { class: "sim-prompt" }, config.question),
      h("div", { class: "scale", role: "group", "aria-label": "Nota de 1 a 5" }, [1, 2, 3, 4, 5].map((n) =>
        h("button", { type: "button", onClick: () => {
          marks[`${id}:${frame}`] = n;
          k++;
          k < config.order.length ? ask() : finish();
          reveal(body);
        } }, String(n)))),
      h("div", { class: "scale-ends" }, h("span", null, "1 = de jeito nenhum"), h("span", null, "5 = com certeza"))
    );
  }

  function finish() {
    const diffs = config.pairs.map((p) => marks[`${p.id}:pos`] - marks[`${p.id}:neg`]);
    const changed = diffs.filter((d) => d !== 0).length;
    if (changed === 0) store.unlockAchievement("olho-na-moldura");
    put(body,
      h("div", { class: "result-banner" },
        h("p", { class: "result-big" }, changed ? `Sua nota mudou em ${changed} de ${config.pairs.length} situações` : "Suas notas não mudaram com a moldura"),
        h("p", null, "As seis frases eram, na verdade, três informações contadas de dois jeitos.")
      ),
      config.pairs.map((p) => h("div", { class: "crowd" },
        h("p", null, h("strong", null, p.title)),
        bar("Moldura positiva", marks[`${p.id}:pos`] / 5, String(marks[`${p.id}:pos`]), "a"),
        bar("Moldura negativa", marks[`${p.id}:neg`] / 5, String(marks[`${p.id}:neg`]), "b")
      )),
      insight(config.insight),
      insight(config.tip, true),
      restart(() => { k = 0; marks = {}; ask(); }, "Refazer")
    );
    complete({ diffs });
  }

  ask();
}
