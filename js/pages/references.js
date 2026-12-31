// js/pages/references.js — Fontes dos estudos citados (conteúdo em data/references.js).

import { h } from "../ui/dom.js";
import { references, referencesNote } from "../../data/references.js";

export function renderReferences() {
  return h("div", { class: "page page--policy" },
    h("a", { href: "#/", class: "back-link" }, "← Voltar para a trilha"),
    h("article", { class: "panel policy" },
      h("span", { class: "eyebrow" }, "Trilha de Economia Comportamental"),
      h("h1", null, "Referências"),
      h("p", { html: referencesNote }),
      references.map((g) =>
        h("section", { class: "policy-section" },
          h("h2", null, g.group),
          h("ul", null, g.items.map((i) =>
            h("li", null,
              h("span", { html: i.text }),
              i.url && [" ", h("a", { href: i.url, target: "_blank", rel: "noopener" }, "Acessar ↗")],
              h("br"),
              h("span", { class: "small muted" }, `Usado em: ${i.use}`)
            )
          ))
        )
      )
    )
  );
}
