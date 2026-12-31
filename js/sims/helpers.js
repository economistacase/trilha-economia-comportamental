// js/sims/helpers.js — pedaços de interface usados por várias simulações.

import { h, pct } from "../ui/dom.js";

export const button = (label, onClick, kind = "primary") =>
  h("button", { type: "button", class: `btn btn--${kind}`, onClick }, label);

export const restart = (onClick, label = "Jogar de novo") => h("div", { class: "btn-row" }, button(label, onClick, "ghost"));

export const insight = (html, soft = false) => h("div", { class: `insight ${soft ? "insight--soft" : ""}`, html });

export const progressText = (n, total) => h("p", { class: "small muted" }, `${n} de ${total}`);

/** Barra horizontal com rótulo. ratio de 0 a 1; side "a" (azul) ou "b" (rosa). */
export const bar = (label, ratio, text, side = "b") =>
  h("div", { class: "crowd-row" },
    h("span", null, label),
    h("div", { class: `crowd-bar crowd-bar--${side}` }, h("i", { style: { width: pct(Math.min(1, Math.max(0, ratio))) } })),
    h("span", { class: "crowd-val" }, text)
  );

/** Mostra a parte nova da simulação e leva o foco até ela (teclado e leitor de tela). */
export function reveal(body) {
  body.tabIndex = -1;
  body.style.outline = "none";
  body.focus({ preventScroll: true });
  body.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
