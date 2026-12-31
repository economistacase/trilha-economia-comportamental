// js/sims/choiceRedesign.js — Módulo 3: redesenhar três ambientes.

import { h, simHeader, put, add } from "../ui/dom.js";
import { insight, bar } from "./helpers.js";

export function mount(el, { config, complete }) {
  const body = h("div", { class: "sim-body" });
  const end = h("div", { class: "sim-body", "aria-live": "polite" });
  add(el, simHeader("🏗️", config.title, config.story), body, end);
  const done = {};

  const scene = (s) => {
    const out = h("div", { class: "sim-body", "aria-live": "polite" });
    const cards = s.options.map((o) => h("button", { type: "button", class: "option-card", "aria-pressed": "false", onClick: () => pick(o) }, o.label));
    const pick = (o) => {
      cards.forEach((c, i) => {
        const on = s.options[i] === o;
        c.classList.toggle("is-picked", on);
        c.setAttribute("aria-pressed", String(on));
      });
      put(out,
        h("div", { class: "crowd" },
          h("p", null, h("strong", null, s.metric), " (ilustrativo)"),
          bar("Antes", s.base / 100, `${s.base}%`, "a"),
          bar("Depois", o.result / 100, `${o.result}%`, "b")),
        h("div", { class: `round-result ${o.kind === "nudge" ? "is-ok" : ""}` }, h("p", null, h("strong", null, config.kinds[o.kind])), h("p", null, o.feedback))
      );
      done[s.id] = o.id;
      if (Object.keys(done).length === config.scenes.length) {
        put(end, insight(config.insight), h("p", { class: "small muted" }, "Você pode trocar as escolhas acima e comparar os resultados."));
        complete({ ...done });
      }
    };
    return h("section", { class: "sim-body" },
      h("h4", { class: "sim-section-title" }, `${s.icon} ${s.title}`),
      h("p", { style: { margin: "0" } }, s.text),
      h("div", { class: "option-list" }, cards),
      out);
  };

  put(body, config.scenes.map(scene));
}
