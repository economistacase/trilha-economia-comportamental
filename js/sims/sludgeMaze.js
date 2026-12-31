// js/sims/sludgeMaze.js — Módulo 3: labirinto do cancelamento + classificação nudge/sludge.

import { h, simHeader, put, add } from "../ui/dom.js";
import { button, insight, restart, reveal } from "./helpers.js";

export function mount(el, { config, store, complete }) {
  const body = h("div", { class: "sim-body" });
  add(el, simHeader("🌀", config.title, config.story), body);
  let screen;
  let clicks;

  function subscribe() {
    screen = 0;
    clicks = 0;
    put(body, h("div", { class: "fake-app" },
      h("h4", null, `🎬 ${config.service}`),
      h("p", null, "Filmes e séries sem limites. Primeiro mês grátis!"),
      h("div", null, button("ASSINAR AGORA", () => {
        put(body,
          h("div", { class: "round-result is-ok" }, h("p", null, h("strong", null, "Pronto! Assinatura feita com 1 clique."))),
          h("p", null, "Passaram-se três meses, e você não assiste a nada. Hora de cancelar."),
          h("div", { class: "btn-row" }, button("Quero cancelar", () => { maze(); reveal(body); }))
        );
        reveal(body);
      }))
    ));
  }

  function maze(message) {
    const s = config.screens[screen];
    const click = (o) => {
      clicks++;
      if (o.next) {
        screen++;
        screen < config.screens.length ? maze() : freed();
      } else maze(o.loop);
      reveal(body);
    };
    put(body,
      h("p", { class: "small muted" }, `Cliques para cancelar: ${clicks}`),
      h("div", { class: "fake-app" },
        h("h4", null, s.title),
        h("p", null, s.text),
        message && h("div", { class: "round-result is-bad", role: "status" }, h("p", null, message)),
        h("div", { class: "option-list" }, s.options.map((o) =>
          o.quiet
            ? h("button", { type: "button", class: "link-btn", onClick: () => click(o) }, o.label)
            : button(o.label, () => click(o), o.loop ? "primary" : "secondary")))
      ),
      h("div", { class: "btn-row" }, button("Desistir de cancelar", gaveUp, "ghost"))
    );
  }

  function gaveUp() {
    put(body,
      h("div", { class: "result-banner" }, h("p", { class: "result-big" }, `Você desistiu depois de ${clicks} clique${clicks === 1 ? "" : "s"}`), h("p", null, "É exatamente com isso que o labirinto conta: a assinatura continua ativa por cansaço, não por escolha.")),
      h("div", { class: "btn-row" }, button("Tentar cancelar de novo", () => { screen = 0; maze(); reveal(body); }), button("Seguir em frente", () => { classify(false); reveal(body); }, "secondary"))
    );
    reveal(body);
  }

  function freed() {
    store.unlockAchievement("sobreviveu-ao-sludge");
    put(body,
      h("div", { class: "scoreboard" },
        h("div", null, h("small", null, "Para assinar"), h("strong", null, "1 clique")),
        h("div", null, h("small", null, "Para cancelar"), h("strong", null, `${clicks} cliques`))),
      h("p", null, "Cada tela tinha um truque: caminho escondido, botão grande na direção errada, culpa, pergunta obrigatória, oferta de última hora e dupla negação."),
      h("div", { class: "btn-row" }, button("Agora, classifique →", () => { classify(true); reveal(body); }))
    );
  }

  function classify(escaped) {
    const answered = new Set();
    const end = h("div", { class: "sim-body", "aria-live": "polite" });
    put(body,
      h("h4", { class: "sim-section-title" }, config.classify.title),
      config.classify.items.map((item) => {
        const out = h("div", { "aria-live": "polite" });
        const pick = (value) => {
          buttons.forEach((b) => { b.disabled = true; });
          const ok = value === item.answer;
          put(out, h("div", { class: `round-result ${ok ? "is-ok" : "is-bad"}` }, h("p", null, h("strong", null, `${ok ? "Certo" : "Na verdade"}: ${item.answer === "nudge" ? "nudge" : "sludge ou uso abusivo"}. `), item.feedback)));
          answered.add(item.id);
          if (answered.size === config.classify.items.length) {
            put(end, insight(config.insight), restart(subscribe, "Refazer desde o início"));
            complete({ escaped, clicks });
          }
        };
        const buttons = [button("👉 Nudge ético", () => pick("nudge"), "secondary"), button("🌀 Sludge", () => pick("sludge"), "secondary")];
        return h("div", { class: "ad-card" }, h("p", null, item.text), h("div", { class: "btn-row" }, buttons), out);
      }),
      end
    );
  }

  subscribe();
}
