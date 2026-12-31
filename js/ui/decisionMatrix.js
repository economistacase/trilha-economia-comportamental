// js/ui/decisionMatrix.js
// Matrizes interativas por clique/toque (nada depende de hover). Dados em data/matrices.js.
//
//   createDecisionMatrix(matrix, { mode, onComplete, showHeader })
//     type "compare" (previsão clássica × comportamento real)
//       mode "explore"  → conclui quando todas as células foram abertas
//       mode "diagnose" → além de explorar, o usuário liga cada linha a um viés
//     type "impact" (custo × eficácia)
//       mode "place"    → o usuário posiciona cada ação na célula certa
//       mode "explore"  → as ações já aparecem nas células; tocar mostra a explicação

import { h, put, add } from "./dom.js";

export function createDecisionMatrix(matrix, options = {}) {
  const { showHeader = true } = options;
  const root = h("section", { class: `dm dm--${matrix.type}` });
  if (showHeader) {
    add(root, h("header", { class: "dm-head" },
      h("div", { class: "dm-tags" },
        matrix.theme && h("span", { class: "chip" }, matrix.theme),
        matrix.concept && h("span", { class: "chip chip--soft" }, matrix.concept)
      ),
      h("h3", { class: "dm-title" }, matrix.title),
      matrix.description && h("p", { class: "dm-desc" }, matrix.description)
    ));
  }
  if (matrix.type === "impact") buildImpact(root, matrix, options);
  else buildCompare(root, matrix, options);
  return { el: root };
}

const card = (tone, title, ...body) =>
  h("div", { class: `dm-explain-card ${tone ? `dm-explain-card--${tone}` : ""}` }, h("p", { class: "dm-explain-title" }, title), ...body);

// ---------------------------------------------------------------- Comparar

function buildCompare(root, matrix, { mode = "explore", onComplete }) {
  const total = matrix.rows.length * 2;
  const seen = new Set();
  const buttons = [];
  const explain = h("div", { "aria-live": "polite" }, h("p", { class: "dm-hint" }, "Toque numa célula para ler a explicação."));
  const counter = h("p", { class: "dm-hint" });

  const grid = h("div", { class: "dm-grid dm-grid--compare", role: "group", "aria-label": `Matriz: ${matrix.title}` },
    h("div", { class: "dm-corner" }, "Situação"),
    h("div", { class: "dm-colhead dm-colhead--a" }, "Previsão clássica"),
    h("div", { class: "dm-colhead dm-colhead--b" }, "Comportamento real")
  );

  for (const row of matrix.rows) {
    add(grid, h("div", { class: "dm-rowhead" }, row.label));
    for (const side of ["a", "b"]) {
      const key = `${row.id}:${side}`;
      const btn = h("button", { type: "button", class: `dm-cell dm-cell--${side}`, "aria-pressed": "false", onClick: () => open(row, side, btn, key) }, row[side].text);
      buttons.push(btn);
      add(grid, btn);
    }
  }
  updateCounter();
  add(root, h("div", { class: "dm-scroll" }, grid), counter, explain);

  function updateCounter() {
    counter.textContent = seen.size < total ? `${seen.size} de ${total} células abertas` : "✓ Todas as células abertas";
  }

  function open(row, side, btn, key) {
    buttons.forEach((b) => {
      b.classList.toggle("is-selected", b === btn);
      b.setAttribute("aria-pressed", String(b === btn));
    });
    btn.classList.add("is-seen");
    const first = !seen.has(key);
    seen.add(key);
    updateCounter();
    put(explain, card("", [h("span", { class: `tag-${side}` }, side === "a" ? "Previsão clássica" : "Comportamento real"), ` · ${row.label}`], h("p", null, row[side].explanation)));
    if (mode === "explore" && first && seen.size === total) onComplete?.({ explored: true });
  }

  if (mode === "diagnose") add(root, buildDiagnosis(matrix, onComplete));
}

function buildDiagnosis(matrix, onComplete) {
  const solved = new Set();
  const box = h("div", { class: "dm-diagnose" }, h("h4", null, "Diagnóstico: qual viés explica cada linha?"));
  for (const row of matrix.rows) {
    const feedback = h("p", { "aria-live": "polite" });
    const picks = matrix.biases.map((b) => h("button", { type: "button", class: "dm-pick", onClick: (e) => check(b, e.currentTarget) }, b.label));
    const line = h("div", { class: "dm-diagnose-row" }, h("strong", null, row.label), h("div", { class: "dm-tray" }, picks), feedback);
    const check = (b, btn) => {
      if (b.id !== row.bias) {
        btn.disabled = true;
        feedback.textContent = `${b.label} não é a melhor explicação aqui. Releia a célula rosa desta linha.`;
        return;
      }
      solved.add(row.id);
      line.classList.add("is-ok");
      picks.forEach((p) => { p.disabled = true; });
      btn.setAttribute("aria-pressed", "true");
      feedback.textContent = `✅ ${row.why}`;
      if (solved.size === matrix.rows.length) onComplete?.({ diagnosed: true });
    };
    add(box, line);
  }
  return box;
}

// ---------------------------------------------------------------- Impacto

function buildImpact(root, matrix, { mode = "place", onComplete }) {
  const placed = new Set();
  let active = null;
  const cells = new Map();
  const explain = h("div", { "aria-live": "polite" });
  const at = (e, c) => matrix.items.filter((i) => i.effect === e && i.cost === c);
  const token = (i) => h("span", { class: "dm-token" }, i.short);

  const tray = h("div", { class: "dm-tray" });
  const picks = new Map();
  if (mode === "place") {
    for (const item of matrix.items) {
      const b = h("button", { type: "button", class: "dm-pick", "aria-pressed": "false", onClick: () => select(item) }, item.label);
      picks.set(item.id, b);
      add(tray, b);
    }
    add(root, h("p", { class: "dm-hint" }, "1. Escolha uma ação. 2. Toque na célula em que ela se encaixa."), tray);
  }

  const lastE = matrix.effects.length - 1;
  const lastC = matrix.costs.length - 1;
  const grid = h("div", { class: "dm-grid dm-grid--impact", role: "group", "aria-label": `Matriz de impacto: ${matrix.title}`, style: { "--cols": matrix.costs.length } },
    h("div", { class: "dm-corner" }, "Eficácia ↓", h("br"), "Custo →"),
    matrix.costs.map((c) => h("div", { class: "dm-colhead" }, c))
  );
  matrix.effects.forEach((effect, e) => {
    add(grid, h("div", { class: "dm-rowhead" }, effect));
    matrix.costs.forEach((cost, c) => {
      const tone = e === 0 && c === 0 ? "dm-cell--best" : e === lastE && c === lastC ? "dm-cell--worst" : "";
      const btn = h("button", { type: "button", class: `dm-cell dm-cell--impact ${tone}`, onClick: () => (mode === "place" ? place(e, c) : show(e, c)) });
      cells.set(`${e},${c}`, btn);
      paint(e, c);
      add(grid, btn);
    });
  });
  add(root, h("div", { class: "dm-scroll" }, grid), explain);
  if (mode === "explore") put(explain, h("p", { class: "dm-hint" }, "Toque nas células com letras para entender cada opção."));

  function paint(e, c) {
    const items = at(e, c).filter((i) => mode === "explore" || placed.has(i.id));
    const btn = cells.get(`${e},${c}`);
    put(btn, items.map(token));
    btn.setAttribute("aria-label", `${matrix.effects[e]}, ${matrix.costs[c]}${items.length ? `: ${items.map((i) => i.short).join(", ")}` : ": vazia"}`);
  }

  function highlight(e, c) {
    for (const [k, b] of cells) b.classList.toggle("is-selected", k === `${e},${c}`);
  }

  function select(item) {
    active = item;
    for (const [id, b] of picks) b.setAttribute("aria-pressed", String(id === item.id));
    put(explain, h("p", { class: "dm-hint" }, `Onde fica “${item.label}”?`));
  }

  function place(e, c) {
    highlight(e, c);
    if (!active) {
      put(explain, card("", `${matrix.effects[e]} · ${matrix.costs[c]}`, h("p", null, matrix.quadrants?.[e]?.[c] || ""), placed.size < matrix.items.length && h("p", { class: "dm-hint" }, "Escolha uma ação na lista acima para posicioná-la.")));
      return;
    }
    const item = active;
    if (item.effect !== e || item.cost !== c) {
      const tips = [];
      if (item.cost !== c) tips.push(item.cost < c ? "ela custa menos do que isso" : "ela custa mais do que isso");
      if (item.effect !== e) tips.push(item.effect < e ? "o efeito é maior" : "o efeito é menor");
      put(explain, card("bad", "Ainda não", h("p", null, `Pense de novo em “${item.label}”: ${tips.join(" e ")}.`)));
      return;
    }
    placed.add(item.id);
    const b = picks.get(item.id);
    b.disabled = true;
    b.setAttribute("aria-pressed", "false");
    active = null;
    paint(e, c);
    const done = placed.size === matrix.items.length;
    put(explain, card("ok", `✅ ${item.short}: ${matrix.effects[e].toLowerCase()}, ${matrix.costs[c].toLowerCase()}`,
      h("p", null, item.explanation),
      h("p", null, h("strong", null, matrix.quadrants?.[e]?.[c] || "")),
      done && h("p", null, "Matriz completa! Toque em qualquer célula para revisar.")
    ));
    if (done) onComplete?.({ placed: true });
  }

  function show(e, c) {
    highlight(e, c);
    const items = at(e, c);
    put(explain, items.length
      ? items.map((i) => card("", `${i.short}: ${matrix.effects[e].toLowerCase()}, ${matrix.costs[c].toLowerCase()}`, h("p", null, i.explanation)))
      : h("p", { class: "dm-hint" }, "Nenhuma opção desta rodada fica nesta célula."));
  }
}
