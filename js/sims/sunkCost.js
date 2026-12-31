// js/sims/sunkCost.js — Módulo 2: insistir ou sair (custo afundado e contabilidade mental).

import { h, simHeader, put, add } from "../ui/dom.js";
import { restart, insight, progressText, reveal } from "./helpers.js";

export function mount(el, { config, complete }) {
  const body = h("div", { class: "sim-body" });
  add(el, simHeader("🚪", config.title, config.story), body);
  let k = 0;
  let picks = {};

  function ask() {
    const [id, version] = config.order[k];
    const p = config.pairs.find((x) => x.id === id);
    const v = p[version];
    const pick = (value) => {
      picks[`${id}:${version}`] = value;
      k++;
      k < config.order.length ? ask() : finish();
      reveal(body);
    };
    put(body,
      progressText(k + 1, config.order.length),
      h("span", { class: "chip chip--soft" }, p.tag),
      h("p", { html: v.text, style: { fontSize: "var(--fs-lg)" } }),
      h("div", { class: "btn-row btn-row--big" },
        h("button", { type: "button", class: "btn btn--big", onClick: () => pick("yes") }, v.yes),
        h("button", { type: "button", class: "btn btn--big", onClick: () => pick("no") }, v.no))
    );
  }

  function finish() {
    const changed = config.pairs.filter((p) => picks[`${p.id}:a`] !== picks[`${p.id}:b`]).length;
    put(body,
      h("div", { class: "result-banner" },
        h("p", { class: "result-big" }, changed ? `Em ${changed} de ${config.pairs.length} casos, o passado mudou sua decisão` : "O passado não mudou nenhuma decisão sua"),
        h("p", null, "Eram três situações, cada uma em duas versões que só diferiam no que já tinha acontecido.")
      ),
      config.pairs.map((p) => {
        const a = picks[`${p.id}:a`];
        const b = picks[`${p.id}:b`];
        return h("div", { class: `round-result ${a === b ? "is-ok" : "is-bad"}` },
          h("p", null, h("strong", null, `${p.title}: `), `“${p.a[a]}” e “${p.b[b]}”.`),
          h("p", null, a === b ? p.same : p.diff));
      }),
      insight(config.insight),
      insight(config.tip, true),
      restart(() => { k = 0; picks = {}; ask(); }, "Refazer")
    );
    complete({ changed });
  }

  ask();
}
