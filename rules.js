{
  const D = window.WGG_DATA, M = window.WGG;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const lab = Object.fromEntries(D.indicators.map(i => [i.key, i.label]));
  const sign = v => (v > 0 ? "+" : "−") + Math.abs(v);
  const fx = e => Object.entries(e).map(([k, v]) => `<span class="${v > 0 ? "pos" : "neg"}">${esc(lab[k])} ${sign(v)}</span>`).join(", ");
  const tag = t => `<span class="tag ${t === "Sourced" ? "t-src" : t === "Mixed" ? "t-mix" : "t-rsn"}">${esc(t)}</span>`;
  const card = (title, ifText, r) => `
    <article class="rule">
      <h4>${title} ${tag(r.tag)}</h4>
      <dl>
        <dt>IF</dt><dd>${ifText}</dd>
        <dt>THEN</dt><dd>${fx(r.effects)}</dd>
        <dt>BECAUSE</dt><dd>${esc(r.because)}</dd>
        <dt>Evidence</dt><dd>${esc(r.evidence)}</dd>
        <dt>How the weight was set</dt><dd>${esc(r.weight)}</dd>
        <dt>Course concepts</dt><dd>${esc(r.concepts)}</dd>
        <dt>Assumption</dt><dd>${esc(r.assumption)}</dd>
      </dl>
    </article>`;

  document.getElementById("ruleslist").innerHTML = D.decisions.map(d => `
    <h3>${esc(d.name)} <span style="font-weight:400;font-size:15px;color:var(--soft)">· applies: ${esc(d.applies.toLowerCase().replace(/\bai\b/g, "AI"))}</span></h3>
    <p>${esc(d.about)}</p>
    <div class="rgrid">${d.options.map(o => card(esc(o.name), `${esc(d.name)} = ${esc(o.name)}`, o)).join("")}</div>`).join("");

  document.getElementById("xlist").innerHTML = `<div class="rgrid">` + D.interactions.map(x =>
    card(`${esc(x.id)} · ${esc(x.pair)}: ${esc(x.short)}`, esc(x.if), x)).join("") + `</div>`;

  document.getElementById("indtable").innerHTML = `<thead><tr><th>Indicator</th><th>Definition</th><th>Course area</th><th>Who it matters to most</th></tr></thead><tbody>` +
    D.indicators.map(i => `<tr><td data-l="Indicator"><strong>${esc(i.label)}</strong></td><td data-l="High score means">${esc(i.means)}</td><td data-l="Course area">${esc(i.area)}</td><td data-l="Who">${esc(i.who)}</td></tr>`).join("") + "</tbody>";

  document.getElementById("ctable").innerHTML = `<thead><tr><th>Code</th><th>Concept</th></tr></thead><tbody>` +
    Object.entries(D.concepts).map(([k, v]) => `<tr><td data-l="Code"><strong>${esc(k)}</strong></td><td data-l="Concept">${esc(v)}</td></tr>`).join("") + "</tbody>";

  // Worked example, calculated with the live model
  const A = D.presets["Assisted-review configuration"];
  const B = Object.assign({}, A, { Verification: "None" });
  const C = Object.assign({}, B, { Rubric: "General criteria" });
  const Dp = Object.assign({}, C, { "AI involvement": "AI grades automatically (low-stakes)" });
  const rows = [["Policy A: Assisted-review configuration", A], ["Policy B: A without verification", B], ["Policy C: B with general criteria", C], ["Policy D: C with automatic grading", Dp]];
  const short = { Accuracy: "Acc", Fairness: "Fair", Procedural: "Proc", Accountability: "Acct", Privacy: "Priv", Workload: "Work", Environment: "Env" };
  document.getElementById("worked").innerHTML = `<thead><tr><th>Policy</th>${M.IND.map(k => `<th class="num">${short[k]}</th>`).join("")}<th>Interactions fired</th></tr></thead><tbody>` +
    rows.map(([n, p]) => { const r = M.score(p); return `<tr><td>${esc(n)}</td>${M.IND.map(k => `<td class="num">${r.scores[k]}</td>`).join("")}<td>${r.fired.length ? esc(r.fired.join(", ")) : "none"}</td></tr>`; }).join("") + "</tbody>";
  const a = M.score(A).scores, c = M.score(C).scores, d = M.score(Dp).scores;
  document.getElementById("workednote").textContent =
    `Under the draft weights, removing verification and switching to general criteria buys ${c.Workload - a.Workload} more staff-workload points and costs ${a.Accuracy - c.Accuracy} points of accuracy. Letting AI then set the grade itself fires W1 as well: ${d.Workload - c.Workload} more staff-workload points cost a further ${c.Accuracy - d.Accuracy} points of accuracy and ${c.Accountability - d.Accountability} of governance accountability.`;
}
