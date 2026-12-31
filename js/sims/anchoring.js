// js/sims/anchoring.js — Módulo 1: roda da sorte (ancoragem).

import { h, simHeader, put, add, wait } from "../ui/dom.js";
import { button, restart, insight, bar, reveal } from "./helpers.js";

export function mount(el, { config, complete }) {
  const body = h("div", { class: "sim-body" });
  add(el, simHeader("🎡", config.title, config.story), body);

  function start() {
    const wheel = h("div", { class: "wheel", role: "img", "aria-label": "Roda da sorte" }, "?");
    const spin = button("Girar a roda", async () => {
      spin.disabled = true;
      const anchor = config.anchors[Math.floor(Math.random() * config.anchors.length)];
      wheel.classList.add("is-spinning");
      await wait(900);
      wheel.textContent = String(anchor);
      await wait(500);
      compare(anchor);
    });
    put(body, wheel, h("div", { class: "btn-row btn-row--center" }, spin));
  }

  function compare(anchor) {
    put(body,
      h("div", { class: "wheel" }, String(anchor)),
      h("p", { class: "sim-prompt" }, config.question),
      h("p", null, `Primeiro: é mais ou menos do que ${anchor}%?`),
      h("div", { class: "btn-row" }, button(`Menos de ${anchor}%`, () => estimate(anchor), "secondary"), button(`Mais de ${anchor}%`, () => estimate(anchor), "secondary"))
    );
    reveal(body);
  }

  function estimate(anchor) {
    const out = h("output", null, `${anchor}%`);
    const range = h("input", { type: "range", min: "0", max: "100", value: String(anchor), "aria-label": "Seu palpite em porcentagem", onInput: () => { out.textContent = `${range.value}%`; } });
    put(body,
      h("p", { class: "sim-prompt" }, "Agora, o seu palpite exato:"),
      h("div", { class: "slider" }, out, range),
      h("div", { class: "btn-row" }, button("Confirmar palpite", () => result(anchor, Number(range.value))))
    );
    reveal(body);
  }

  function result(anchor, guess) {
    const [low, high] = config.anchors;
    put(body,
      h("div", { class: "scoreboard" },
        h("div", null, h("small", null, "Sua roda parou em"), h("strong", null, String(anchor))),
        h("div", null, h("small", null, "Seu palpite"), h("strong", null, `${guess}%`)),
        h("div", null, h("small", null, "Valor real"), h("strong", null, `cerca de ${config.truth}%`))
      ),
      h("div", { class: "crowd" },
        h("p", null, h("strong", null, "Palpite médio no experimento original")),
        bar(`Quem viu o ${low}`, config.study.low / 100, `${config.study.low}%`, "a"),
        bar(`Quem viu o ${high}`, config.study.high / 100, `${config.study.high}%`, "b")
      ),
      insight(config.insight),
      h("p", { class: "small muted" }, config.note),
      restart(start, "Girar de novo")
    );
    complete({ anchor, guess });
    reveal(body);
  }

  start();
}
